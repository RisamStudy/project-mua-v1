"use client"

import { Card } from "@/components/card"
import { Button } from "@/components/button"
import { Plus, Edit2, Trash2 } from "lucide-react"
import Link from "next/link"

export default function ProductsPage() {
  const products = [
    {
      id: 1,
      name: "Gold Bridal Package",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD0KLoYin0xWsGYQA8m9uTwHDOFPWvMnzMIizFlG_CoSloJMQgK_1dWD7ZoYcy2d5MeZCN-CqNddt8xzErCxd9kYXUnRSSdsfNaE4pHOoqi8_6rSnlRj8i-E3RE_pwsN0IKBuhDIo4x3_s71XUMSjekQmZnmwrgrIVLy3YSswQLC736iDKxafnm5l-kSlBPvD2dI7DPFoVsLpoSw4x2y_DBcPG2k2Dts_hPsSxTk26bzMQ5eUd3Nosi-DGKBcikLxa5AX2l0iBU7FY",
    },
    {
      id: 2,
      name: "Elegant White Gown",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBRrOgxjPZyYsX6eHG6gcNJ8gwltBcHvZiuX2LYg2YE4UduyDElMtzg2imjsIs335SikTMaaY_o9QpLf8AkQthl9ASOrUrwWlwxdqQewQ6hFXOth7VFwcsH_oq9WtAU1CrLrzVKtqFkEOpIav023-VcwrLwYOi2i7yEbipiBPFgLXxWTiJC9OxG0U9PvMhnNLVJDw65gUyAlMtJAJaHS78E-csjeZn3x7o1QgD1iS7glDBp5v9qt86p4FT2yI2NhzGR2y9JuH33Lq0",
    },
    {
      id: 3,
      name: "Engagement Makeup",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCseZxenI6TiYv15AcUYR1Q7ooxmfhQWCPpVVMcHFRc8D342IQDyeNVEZukMWIxSfNlp9rwZPV3V2GkdTknaDpAXK7vmkp1svEZpkibsiHivailOkq9Q2Zhvhd4TbR-m04aYB2ZY35x-RycrzEmaSc7ryT5RGwu03uWGTMX3TTGy9zKdtsZvsGWM2rwVIkZ3kORESTr1HnJiutFLPocBCi_nkVdZUbFUvAVtcTsKztPBC588f4RcWf2cNLGmdZhzaxlmfaYVKCH56E",
    },
    {
      id: 4,
      name: "Mermaid Style Gown",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAra44BHcUmutlLF5-Oa3cjkr18w-wAKUe5IJvRtP_QJs9B8KTx4kE08V4-nzMhKXPmOBk1v_ioysJsJxjhcrVPNphSekusCKOnwei0dDiKyeQ8C8nXIyXZ3XVFeXFEqNTHiBMZ34EHW1Eh1kKBzCqEJcu-0QLxaE9_LQ481f3rMzTCC6bMtPYL6sp_MwUcqqmLgwraiYP0ko2Aum1BZwsbFMcqPdpiKY5ltqXCt0eQWAvDcwWel7_87x_tdFmZP372xFX1Mfd1omI",
    },
  ]

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-text-dark">Products</h1>
          <p className="text-secondary-dark">Browse and manage your products and services</p>
        </div>
        <Link href="/products/create">
          <Button className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add New Product
          </Button>
        </Link>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden group hover:shadow-lg transition-shadow">
            <div className="h-48 bg-surface-dark overflow-hidden">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="p-4 space-y-4">
              <h3 className="font-semibold text-text-dark">{product.name}</h3>
              <div className="flex gap-2">
                <Link href={`/products/${product.id}/edit`} className="flex-1">
                  <Button className="w-full bg-primary/20 hover:bg-primary/30 text-primary text-sm py-2 flex items-center justify-center gap-1">
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </Button>
                </Link>
                <button className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-500 rounded-lg text-sm py-2 flex items-center justify-center gap-1">
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
