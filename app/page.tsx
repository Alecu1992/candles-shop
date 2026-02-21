"use client";

import { useMemo, useState } from "react";

type Product = {
  id: string;
  name: string;
  pricePence: number;
  description: string;
};

const PRODUCTS: Product[] = [
  {
    id: "amber-jar-200",
    name: "Amber jar candle 200g",
    pricePence: 1599,
    description: "Hand-poured candle. Soy wax. Approx. 35 hours burn time."
  },
  {
    id: "ceramic-jar-250",
    name: "Ceramic jar candle 250g",
    pricePence: 2499,
    description: "Ceramic jar candle with cotton wick."
  }
];

type CartItem = { productId: string; qty: number };

export default function HomePage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const total = useMemo(() => {
    return cart.reduce((sum, it) => {
      const p = PRODUCTS.find((x) => x.id === it.productId);
      return sum + (p ? p.pricePence * it.qty : 0);
    }, 0);
  }, [cart]);

  function add(productId: string) {
    setCart((prev) => {
      const found = prev.find((x) => x.productId === productId);
      if (found) {
        return prev.map((x) =>
          x.productId === productId ? { ...x, qty: x.qty + 1 } : x
        );
      }
      return [...prev, { productId, qty: 1 }];
    });
  }

  function remove(productId: string) {
    setCart((prev) => {
      const found = prev.find((x) => x.productId === productId);
      if (!found) return prev;
      if (found.qty <= 1) return prev.filter((x) => x.productId !== productId);
      return prev.map((x) =>
        x.productId === productId ? { ...x, qty: x.qty - 1 } : x
      );
    });
  }

  return (
    <main style={{ maxWidth: 960, margin: "0 auto", padding: 24 }}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 12,
          alignItems: "baseline"
        }}
      >
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>Candles shop</h1>
        <div style={{ fontWeight: 700 }}>
          Total: £{(total / 100).toFixed(2)}
        </div>
      </header>

      <p style={{ marginTop: 8, opacity: 0.75 }}>
        UK delivery. Secure checkout (Stripe) will be added next.
      </p>

      <h2 style={{ marginTop: 24, fontSize: 20, fontWeight: 700 }}>
        Products
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 16,
          marginTop: 12
        }}
      >
        {PRODUCTS.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 14,
              padding: 14
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 800 }}>{p.name}</div>
            <div style={{ marginTop: 8, opacity: 0.8 }}>{p.description}</div>
            <div style={{ marginTop: 10, fontWeight: 800 }}>
              £{(p.pricePence / 100).toFixed(2)}
            </div>
            <button
              onClick={() => add(p.id)}
              style={{
                marginTop: 12,
                padding: "10px 12px",
                borderRadius: 12,
                border: "1px solid #111",
                fontWeight: 700
              }}
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: 28, fontSize: 20, fontWeight: 700 }}>Cart</h2>

      {cart.length === 0 ? (
        <p style={{ marginTop: 8, opacity: 0.75 }}>Your cart is empty.</p>
      ) : (
        <div style={{ marginTop: 10 }}>
          {cart.map((it) => {
            const p = PRODUCTS.find((x) => x.id === it.productId);
            if (!p) return null;
            return (
              <div
                key={it.productId}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: "1px solid #eee"
                }}
              >
                <div>
                  <div style={{ fontWeight: 800 }}>{p.name}</div>
                  <div style={{ opacity: 0.75 }}>
                    £{(p.pricePence / 100).toFixed(2)} each
                  </div>
                </div>
                <div
                  style={{ display: "flex", alignItems: "center", gap: 10 }}
                >
                  <button
                    onClick={() => remove(it.productId)}
                    style={{
                      padding: "6px 10px",
                      borderRadius: 10,
                      border: "1px solid #111"
                    }}
                  >
                    -
                  </button>
                  <div
                    style={{
                      minWidth: 20,
                      textAlign: "center",
                      fontWeight: 800
                    }}
                  >
                    {it.qty}
                  </div>
                  <button
                    onClick={() => add(it.productId)}
                    style={{
                      padding: "6px 10px",
                      borderRadius: 10,
                      border: "1px solid #111"
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}