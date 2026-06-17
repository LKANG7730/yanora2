'use client';
export function Footer() {
  return (
    <footer
      style={{
        background: "#17211D",
        padding: "80px 48px 48px",
      }}
    >
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 80,
          marginBottom: 80,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 20,
              fontWeight: 500,
              letterSpacing: "0.12em",
              color: "#F8F6F2",
              marginBottom: 20,
            }}
          >
            YANORA
          </div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 12,
              fontWeight: 300,
              lineHeight: 1.9,
              color: "rgba(248,246,242,0.7)",
              maxWidth: 260,
            }}
          >
            AI Facial Intelligence Platform.
            <br />
            先理解，再改变。
          </div>
        </div>

        <div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 9,
              letterSpacing: "0.25em",
              color: "#2F6F64",
              marginBottom: 24,
            }}
          >
            PLATFORM
          </div>
          {["Analysis Method", "Real Cases", "Partner Doctors", "Journey", "International"].map(
            (item) => (
              <div
                key={item}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  fontWeight: 300,
                  color: "rgba(248,246,242,0.72)",
                  marginBottom: 16,
                  cursor: "pointer",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(248,246,242,0.8)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(248,246,242,0.72)")}
              >
                {item}
              </div>
            )
          )}
        </div>

        <div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 9,
              letterSpacing: "0.25em",
              color: "#2F6F64",
              marginBottom: 24,
            }}
          >
            CONTACT
          </div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 12,
              fontWeight: 300,
              lineHeight: 2,
              color: "rgba(248,246,242,0.72)",
            }}
          >
            Shanghai, China
            <br />
            Global Client Support
            <br />
            hello@yanora.ai
          </div>
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid rgba(248,246,242,0.08)",
          paddingTop: 32,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 10,
            fontWeight: 300,
            color: "rgba(248,246,242,0.25)",
            letterSpacing: "0.1em",
          }}
        >
          © 2026 YANORA. All rights reserved.
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 10,
            fontWeight: 300,
            color: "rgba(248,246,242,0.25)",
            letterSpacing: "0.1em",
          }}
        >
          Privacy · Terms · 隐私政策
        </div>
      </div>
    </footer>
  );
}
