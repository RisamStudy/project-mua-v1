"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import { JsonValue } from "@prisma/client/runtime/library";

interface Client {
  id: string;
  brideName: string;
  groomName: string;
  eventLocation: string;
}

interface OrderItemData {
  name: string;
  quantity: number;
  price: number;
  total: number;
}

interface Order {
  id: string;
  orderNumber: string;
  clientId: string;
  eventLocation: string;
  items: JsonValue;
  stageModelPhoto: string | null;
  chairModel: string | null;
  tentColorPhoto: string | null;
  softlensColor: string | null;
  dressPhotos: JsonValue;
  specialRequest: string | null;
  totalAmount: string;
  paidAmount: string;
  remainingAmount: string;
  paymentStatus: string;
}

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

const compressImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    // Safari compatibility check
    if (!window.FileReader || !window.HTMLCanvasElement) {
      reject(new Error('Browser tidak mendukung kompresi gambar'));
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (e) => {
      const img = new Image();
      img.crossOrigin = 'anonymous'; // Safari compatibility
      img.src = e.target?.result as string;
      
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          let width = img.width;
          let height = img.height;

          const maxWidth = 1200;
          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error('Tidak dapat membuat context canvas'));
            return;
          }

          // Safari-specific canvas settings
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, width, height);

          // Safari prefers callback approach over Promise
          canvas.toBlob(
            (blob) => {
              if (blob) {
                const reader = new FileReader();
                reader.readAsDataURL(blob);
                reader.onload = () => resolve(reader.result as string);
                reader.onerror = () => reject(new Error('Gagal membaca hasil kompresi'));
              } else {
                reject(new Error('Gagal mengkompresi gambar'));
              }
            },
            "image/jpeg",
            0.85
          );
        } catch (error) {
          reject(error);
        }
      };
      
      img.onerror = () => reject(new Error('Gagal memuat gambar'));
    };
    
    reader.onerror = () => reject(new Error('Gagal membaca file'));
  });
};

export default function EditOrderForm({
  order,
  clients,
}: {
  order: Order;
  clients: Client[];
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Parse items - handle both array and stringified JSON
  const parseItems = (itemsData: JsonValue): OrderItemData[] => {
    if (Array.isArray(itemsData))
      return itemsData as unknown as OrderItemData[];
    if (typeof itemsData === "string") {
      try {
        const parsed = JSON.parse(itemsData);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }
    return [];
  };

  // Parse dressPhotos from JsonValue
  const parseDressPhotos = (photos: JsonValue): string[] => {
    if (Array.isArray(photos)) {
      return [...(photos as string[]), "", "", ""].slice(0, 3);
    }
    return ["", "", ""];
  };

  const [selectedClient, setSelectedClient] = useState(order.clientId);
  const [eventLocation, setEventLocation] = useState(order.eventLocation);
  const [items, setItems] = useState<OrderItem[]>(
    parseItems(order.items).map((item, idx) => ({
      id: idx.toString(),
      ...item,
    }))
  );

  const [stageModelPhoto, setStageModelPhoto] = useState<string>(
    order.stageModelPhoto || ""
  );
  const [tentColorPhoto, setTentColorPhoto] = useState<string>(
    order.tentColorPhoto || ""
  );
  const [dressPhotos, setDressPhotos] = useState<string[]>(
    parseDressPhotos(order.dressPhotos)
  );

  const [chairModel, setChairModel] = useState(order.chairModel || "");
  const [softlensColor, setSoftlensColor] = useState(order.softlensColor || "");
  const [specialRequest, setSpecialRequest] = useState(
    order.specialRequest || ""
  );
  const [paymentStatus, setPaymentStatus] = useState(order.paymentStatus);
  const [paidAmount, setPaidAmount] = useState(parseFloat(order.paidAmount) || 0);

  const handleClientChange = (clientId: string) => {
    setSelectedClient(clientId);
    const client = clients.find((c) => c.id === clientId);
    if (client) {
      setEventLocation(client.eventLocation);
    }
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (value: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setError("Format foto harus JPG, JPEG, PNG, atau WebP");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Ukuran foto maksimal 10MB");
      return;
    }

    try {
      const compressed = await compressImage(file);
      setter(compressed);
      setError("");
    } catch {
      setError("Gagal memproses foto");
    }
  };

  const handleDressPhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setError("Format foto harus JPG, JPEG, PNG, atau WebP");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Ukuran foto maksimal 10MB");
      return;
    }

    try {
      const compressed = await compressImage(file);
      const newPhotos = [...dressPhotos];
      newPhotos[index] = compressed;
      setDressPhotos(newPhotos);
      setError("");
    } catch {
      setError("Gagal memproses foto");
    }
  };

  const calculateItemTotal = (quantity: number, price: number) => {
    return quantity * price;
  };

  const addItem = () => {
    setItems([
      ...items,
      {
        id: Date.now().toString(),
        name: "",
        quantity: 1,
        price: 0,
        total: 0,
      },
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const updateItem = (
    id: string,
    field: keyof OrderItem,
    value: string | number
  ) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: value };
          if (field === "quantity" || field === "price") {
            updated.total = calculateItemTotal(
              field === "quantity" ? Number(value) : item.quantity,
              field === "price" ? Number(value) : item.price
            );
          }
          return updated;
        }
        return item;
      })
    );
  };

  const grandTotal = items.reduce((sum, item) => sum + item.total, 0);
  const remainingAmount = grandTotal - paidAmount;

  // Auto update payment status based on remaining amount
  const autoPaymentStatus = remainingAmount <= 0 ? "Lunas" : "Belum Lunas";

  // Auto update payment status when paid amount changes
  useEffect(() => {
    setPaymentStatus(autoPaymentStatus);
  }, [autoPaymentStatus]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation(); // Safari compatibility
    
    setLoading(true);
    setError("");

    if (!selectedClient) {
      setError("Please select a client");
      setLoading(false);
      return;
    }

    if (items.some((item) => !item.name || item.price <= 0)) {
      setError("Please fill all item details");
      setLoading(false);
      return;
    }

    try {
      const requestBody = {
        clientId: selectedClient,
        eventLocation,
        items: items.map(({ id: _id, ...item }) => item),
        stageModelPhoto: stageModelPhoto || null,
        chairModel,
        tentColorPhoto: tentColorPhoto || null,
        softlensColor,
        dressPhotos: dressPhotos.filter((p) => p !== ""),
        specialRequest,
        totalAmount: grandTotal,
        paidAmount: paidAmount,
        remainingAmount: remainingAmount,
        paymentStatus,
      };

      const response = await fetch(`/api/orders/${order.id}/update`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json", // Safari compatibility
        },
        body: JSON.stringify(requestBody),
        credentials: 'same-origin', // Safari CORS compatibility
      });

      if (!response.ok) {
        const errorText = await response.text();
        let errorData;
        try {
          errorData = JSON.parse(errorText);
        } catch {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        throw new Error(errorData.message || "Failed to update order");
      }

      const data = await response.json();
      
      // Safari-compatible navigation
      if (typeof window !== 'undefined') {
        window.location.href = '/orders';
      } else {
        router.push("/orders");
        router.refresh();
      }
    } catch (err: unknown) {
      console.error('Submit error:', err);
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mb-6 md:mb-8">
        <Link
          href="/orders"
          className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors mb-4"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          <span>Kembali ke Pesanan</span>
        </Link>

        <h1 className="text-2xl md:text-3xl font-bold text-black mb-2">
          Ubah Pesanan #{order.orderNumber}
        </h1>
        <p className="text-sm md:text-base text-gray-400">
          Update detail pesanan untuk klien.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Informasi Klien */}
        <div className="bg-white border border-[#d4b896] rounded-xl p-6">
          <h2 className="text-xl font-bold text-black mb-6">Informasi Klien</h2>
          <div className="space-y-6">
            <div>
              <Label>Pilih Klien</Label>
              <select
                value={selectedClient}
                onChange={(e) => handleClientChange(e.target.value)}
                required
                className="w-full h-12 mt-2 rounded-lg border border-[#d4b896] bg-white px-4 text-black focus:ring-2 focus:ring-[#d4b896]/50 focus:outline-none"
              >
                <option value="">Pilih klien</option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.brideName} & {client.groomName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label>Lokasi Acara</Label>
              <Input
                type="text"
                value={eventLocation}
                onChange={(e) => setEventLocation(e.target.value)}
                required
                className="mt-2"
              />
            </div>
          </div>
        </div>

        {/* Item & Layanan */}
        <div className="bg-white border border-[#d4b896] rounded-xl p-6">
          <h2 className="text-xl font-bold text-black mb-6">
            Item & Layanan yang Dipesan
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-[#d4b896]">
                  <th className="text-left text-sm font-medium text-gray-600 pb-3">
                    Item
                  </th>
                  <th className="text-left text-sm font-medium text-gray-400 pb-3 w-24">
                    Jml
                  </th>
                  <th className="text-left text-sm font-medium text-gray-400 pb-3 w-40">
                    Harga
                  </th>
                  <th className="text-left text-sm font-medium text-gray-400 pb-3 w-40">
                    Total
                  </th>
                  <th className="text-left text-sm font-medium text-gray-400 pb-3 w-20">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-[#d4b896]">
                    <td className="py-3">
                      <Input
                        type="text"
                        value={item.name}
                        onChange={(e) =>
                          updateItem(item.id, "name", e.target.value)
                        }
                        required
                        className="bg-white border-[#d4b896] text-black"
                      />
                    </td>
                    <td className="py-3 px-2">
                      <Input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          updateItem(
                            item.id,
                            "quantity",
                            parseInt(e.target.value)
                          )
                        }
                        required
                        className="bg-white border-[#d4b896] text-black"
                      />
                    </td>
                    <td className="py-3 px-2">
                      <Input
                        type="number"
                        min="0"
                        value={item.price}
                        onChange={(e) =>
                          updateItem(
                            item.id,
                            "price",
                            parseFloat(e.target.value)
                          )
                        }
                        required
                        className="bg-white border-[#d4b896] text-black"
                      />
                    </td>
                    <td className="py-3 px-2">
                      <div className="px-4 py-2 bg-gray-100 rounded-lg text-black">
                        Rp{item.total.toLocaleString("id-ID")}
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        disabled={items.length === 1}
                        className="p-2 text-gray-400 hover:text-red-500 disabled:opacity-30 transition-colors"
                      >
                        <span className="material-symbols-outlined">
                          delete
                        </span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={addItem}
            className="mt-4 flex items-center gap-2 text-[#d4b896] hover:text-[#c4a886] transition-colors"
          >
            <span className="material-symbols-outlined">add</span>
            <span>Tambah Item</span>
          </button>

          <div className="mt-6 pt-6 border-t border-[#d4b896] space-y-4">
            {/* Total Harga */}
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-black">Total Harga</span>
              <span className="text-xl font-bold text-black">
                Rp{grandTotal.toLocaleString("id-ID")}
              </span>
            </div>

            {/* Input Uang yang Dibayar */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Uang yang Dibayar
              </Label>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">Rp</span>
                <Input
                  type="number"
                  min="0"
                  max={grandTotal}
                  value={paidAmount}
                  onChange={(e) => {
                    const value = parseFloat(e.target.value) || 0;
                    // Prevent paid amount from exceeding total
                    if (value <= grandTotal) {
                      setPaidAmount(value);
                    }
                  }}
                  className="flex-1 bg-white border-[#d4b896] text-black"
                  placeholder="0"
                />
              </div>
              <p className="text-xs text-gray-500">
                Masukkan jumlah uang yang sudah dibayar oleh klien (maksimal: Rp{grandTotal.toLocaleString("id-ID")})
              </p>
              {paidAmount > grandTotal && (
                <p className="text-xs text-red-500">
                  Jumlah pembayaran tidak boleh melebihi total harga
                </p>
              )}
            </div>

            {/* Sisa Pembayaran */}
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
              <span className="text-lg font-semibold text-gray-700">Sisa Pembayaran</span>
              <span className={`text-xl font-bold ${remainingAmount > 0 ? 'text-red-600' : 'text-green-600'}`}>
                Rp{remainingAmount.toLocaleString("id-ID")}
              </span>
            </div>

            {/* Status Indicator */}
            {remainingAmount <= 0 && (
              <div className="flex items-center gap-2 text-green-600 text-sm">
                <span className="material-symbols-outlined text-lg">check_circle</span>
                <span>Pembayaran Lunas</span>
              </div>
            )}
            {remainingAmount > 0 && (
              <div className="flex items-center gap-2 text-orange-600 text-sm">
                <span className="material-symbols-outlined text-lg">schedule</span>
                <span>Masih ada sisa pembayaran</span>
              </div>
            )}
          </div>
        </div>

        {/* Detail Dekorasi dengan Foto */}
        <div className="bg-white border border-[#d4b896] rounded-xl p-6">
          <h2 className="text-xl font-bold text-black mb-6">
            Detail Dekorasi Pernikahan
          </h2>

          <div className="space-y-6">
            {/* Model Pelaminan Photo */}
            <div>
              <Label>Foto Model Pelaminan</Label>
              <p className="text-xs text-gray-400 mt-1 mb-3">
                Upload foto model pelaminan (Max 10MB, JPG/PNG/WebP)
              </p>
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <input
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={(e) => handleImageUpload(e, setStageModelPhoto)}
                    className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#d4b896] file:text-black file:cursor-pointer hover:file:bg-[#c4a886]"
                  />
                </div>
                {stageModelPhoto && (
                  <div className="w-24 h-24 rounded-lg overflow-hidden border-2 border-[#d4b896]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={stageModelPhoto}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            <div>
              <Label>Kursi Pelaminan</Label>
              <Input
                type="text"
                value={chairModel}
                onChange={(e) => setChairModel(e.target.value)}
                placeholder="cth: Sofa, Kursi tunggal"
                className="mt-2"
              />
            </div>

            {/* Tent Color Photo */}
            <div>
              <Label>Foto Warna Kain Tenda</Label>
              <p className="text-xs text-gray-400 mt-1 mb-3">
                Upload foto warna kain tenda (Max 10MB, JPG/PNG/WebP)
              </p>
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <input
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={(e) => handleImageUpload(e, setTentColorPhoto)}
                    className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#d4b896] file:text-black file:cursor-pointer hover:file:bg-[#c4a886]"
                  />
                </div>
                {tentColorPhoto && (
                  <div className="w-24 h-24 rounded-lg overflow-hidden border-2 border-[#d4b896]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={tentColorPhoto}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            <div>
              <Label>Warna Tenda</Label>
              <Input
                type="text"
                value={softlensColor}
                onChange={(e) => setSoftlensColor(e.target.value)}
                placeholder="cth: Coklat, Abu-abu"
                className="mt-2"
              />
            </div>

            {/* Dress Photos */}
            <div>
              <Label>Foto Gaun (3 Foto)</Label>
              <p className="text-xs text-gray-400 mt-1 mb-3">
                Upload hingga 3 foto gaun (Max 10MB per foto, JPG/PNG/WebP)
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="space-y-2">
                    <p className="text-xs text-gray-400">
                      Foto Gaun {index + 1}
                    </p>
                    <input
                      type="file"
                      accept="image/jpeg,image/jpg,image/png,image/webp"
                      onChange={(e) => handleDressPhotoUpload(e, index)}
                      className="w-full text-sm text-gray-400 file:mr-2 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-[#d4b896] file:text-black file:text-xs file:cursor-pointer hover:file:bg-[#c4a886]"
                    />
                    {dressPhotos[index] && (
                      <div className="w-full aspect-square rounded-lg overflow-hidden border-2 border-[#d4b896]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={dressPhotos[index]}
                          alt={`Gaun ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label>Permintaan Opsional</Label>
              <textarea
                value={specialRequest}
                onChange={(e) => setSpecialRequest(e.target.value)}
                rows={4}
                className="w-full mt-2 rounded-lg border border-[#d4b896] bg-white px-4 py-3 text-black focus:ring-2 focus:ring-[#d4b896]/50 focus:outline-none resize-none"
              />
            </div>
          </div>
        </div>

        {/* Status Pembayaran */}
        <div className="bg-white border border-[#d4b896] rounded-xl p-6">
          <h2 className="text-xl font-bold text-black mb-6">
            Status Pembayaran
          </h2>

          <div>
            <Label>Status Pembayaran</Label>
            <p className="text-xs text-gray-500 mt-1 mb-2">
              Status akan diperbarui otomatis berdasarkan jumlah pembayaran
            </p>
            <select
              value={paymentStatus}
              onChange={(e) => setPaymentStatus(e.target.value)}
              className="w-full h-12 mt-2 rounded-lg border border-[#d4b896] bg-white px-4 text-black focus:ring-2 focus:ring-[#d4b896]/50 focus:outline-none"
            >
              <option value="Belum Lunas">Belum Lunas</option>
              <option value="Lunas">Lunas</option>
            </select>
            
            {/* Status indicator */}
            <div className="mt-3 p-3 rounded-lg bg-gray-50 border border-gray-200">
              <div className="flex items-center gap-2">
                <span className={`material-symbols-outlined text-lg ${
                  paymentStatus === "Lunas" ? "text-green-600" : "text-orange-600"
                }`}>
                  {paymentStatus === "Lunas" ? "check_circle" : "schedule"}
                </span>
                <span className={`text-sm font-medium ${
                  paymentStatus === "Lunas" ? "text-green-600" : "text-orange-600"
                }`}>
                  {paymentStatus === "Lunas" ? "Pembayaran Lunas" : "Pembayaran Belum Lunas"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-4">
          <Link
            href="/orders"
            className="w-full sm:w-auto px-6 py-3 text-center text-gray-400 hover:text-white transition-colors"
          >
            Batal
          </Link>
          <Button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto bg-[#d4b896] hover:bg-[#c4a886] text-black px-8"
          >
            {loading ? "Menyimpan..." : "Simpan Pesanan"}
          </Button>
        </div>
      </form>
    </>
  );
}
