import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs'; // Force Node.js runtime for crypto support

// Enhanced rate limiting with per-IP tracking and cleanup
const rateLimitMap = new Map<string, { count: number; resetTime: number; blocked: boolean }>();

// Cleanup old entries every 5 minutes to prevent memory leak
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of rateLimitMap.entries()) {
    if (now > value.resetTime) {
      rateLimitMap.delete(key);
    }
  }
}, 5 * 60 * 1000); // 5 minutes

// Rate limiting function with improved error handling
function rateLimit(ip: string, maxRequests: number, windowMs: number): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const key = ip;
  
  try {
    const current = rateLimitMap.get(key);
    
    if (!current || now > current.resetTime) {
      // Reset or initialize the rate limit for this IP
      rateLimitMap.set(key, {
        count: 1,
        resetTime: now + windowMs,
        blocked: false
      });
      return { allowed: true, remaining: maxRequests - 1 };
    }
    
    if (current.count >= maxRequests) {
      // Rate limit exceeded
      current.blocked = true;
      return { allowed: false, remaining: 0 };
    }
    
    // Increment the count
    current.count++;
    rateLimitMap.set(key, current);
    
    return { allowed: true, remaining: maxRequests - current.count };
  } catch (error) {
    console.error('Rate limiting error:', error);
    // Fail open - allow request if rate limiting fails
    return { allowed: true, remaining: maxRequests - 1 };
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Basic security validation without crypto dependencies
  const userAgent = request.headers.get('user-agent');
  if (!userAgent || userAgent.length < 10) {
    return NextResponse.json(
      { message: 'Invalid request' },
      { status: 403 }
    );
  }
  
  // Enforce HTTPS in production
  if (
    process.env.NODE_ENV === 'production' && 
    request.headers.get('x-forwarded-proto') !== 'https'
  ) {
    return NextResponse.redirect(
      `https://${request.headers.get('host')}${pathname}`,
      301
    );
  }
  
  const ip = request.headers.get('x-forwarded-for') || 
             request.headers.get('x-real-ip') || 
             'unknown';
  
  // Strict rate limiting for authentication endpoints
  if (pathname === '/api/auth/login') {
    const { allowed, remaining } = rateLimit(ip, 5, 15 * 60 * 1000); // 5 attempts per 15 minutes
    
    if (!allowed) {
      console.warn('LOGIN_RATE_LIMIT_EXCEEDED:', { ip, pathname });
      
      return NextResponse.json(
        { message: 'Too many login attempts. Please try again later.' },
        { status: 429 }
      );
    }
    
    const response = NextResponse.next();
    response.headers.set('X-RateLimit-Remaining', remaining.toString());
    return addSecurityHeaders(response);
  }
  
  // Rate limiting for sensitive endpoints
  if (pathname.includes('/download-') || pathname.includes('/generate-')) {
    const { allowed, remaining } = rateLimit(ip, 20, 60 * 1000); // 20 requests per minute
    
    if (!allowed) {
      console.warn('API_RATE_LIMIT_EXCEEDED:', { ip, pathname });
      
      return NextResponse.json(
        { message: 'Rate limit exceeded. Please slow down.' },
        { status: 429 }
      );
    }
    
    const response = NextResponse.next();
    response.headers.set('X-RateLimit-Remaining', remaining.toString());
    return addSecurityHeaders(response);
  }
  
  // General API rate limiting
  if (pathname.startsWith('/api/')) {
    const { allowed, remaining } = rateLimit(ip, 100, 60 * 1000); // 100 requests per minute
    
    if (!allowed) {
      console.warn('GENERAL_RATE_LIMIT_EXCEEDED:', { ip, pathname });
      
      return NextResponse.json(
        { message: 'Rate limit exceeded. Please slow down.' },
        { status: 429 }
      );
    }
    
    const response = NextResponse.next();
    response.headers.set('X-RateLimit-Remaining', remaining.toString());
    return addSecurityHeaders(response);
  }
  
  // Add security headers to all responses
  return addSecurityHeaders(NextResponse.next());
}

// Add security headers function (simplified for middleware)
function addSecurityHeaders(response: NextResponse): NextResponse {
  // Prevent XSS attacks
  response.headers.set('X-XSS-Protection', '1; mode=block');
  
  // Prevent clickjacking
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  
  // Prevent MIME type sniffing
  response.headers.set('X-Content-Type-Options', 'nosniff');
  
  // Referrer policy
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  // HSTS (only in production with HTTPS)
  if (process.env.NODE_ENV === 'production') {
    response.headers.set(
      'Strict-Transport-Security',
      'max-age=31536000; includeSubDomains; preload'
    );
  }
  
  // Remove server information
  response.headers.delete('Server');
  response.headers.delete('X-Powered-By');
  
  return response;
}

export const config = {
  matcher: [
    '/api/:path*',
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};