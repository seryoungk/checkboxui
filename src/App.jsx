import { useState } from "react";

export default function App() {
  const [activeTab, setActiveTab] = useState("option1");
  const [option1Checked, setOption1Checked] = useState([]);
  const [option2Checked, setOption2Checked] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const items = [
    { id: 1, label: "성능" },
    { id: 2, label: "디자인" },
    { id: 3, label: "사용 편의성" },
    { id: 4, label: "가격" },
    { id: 5, label: "고객 응대" },
    { id: 6, label: "높은 완성도" },
    { id: 7, label: "기업의 신뢰성" },
  ];

  const MAX_SELECTION = 2;

  const handleOption1Change = (id) => {
    if (option1Checked.includes(id)) {
      setOption1Checked(option1Checked.filter((v) => v !== id));
    } else if (option1Checked.length < MAX_SELECTION) {
      setOption1Checked([...option1Checked, id]);
    }
  };

  const handleOption2Change = (id) => {
    if (option2Checked.includes(id)) {
      setOption2Checked(option2Checked.filter((v) => v !== id));
    } else if (option2Checked.length < MAX_SELECTION) {
      setOption2Checked([...option2Checked, id]);
    } else {
      setShowModal(true);
    }
  };

  const tabStyle = (active) => ({
    padding: "12px 24px",
    color: active ? "#000000ff" : "#c3c4c7ff",
    fontSize: "20px",
    background: active ? "#e4e4e4ff" : "transparent",
    cursor: "pointer",
    fontWeight: 500,
  });

  const cardStyle = {
    background: "#fff",
    borderRadius: 12,
    marginBottom: 12,
    display: "flex",
    alignItems: "center",
    gap: 12,
    color: "#3a3a3aff",
    fontSize: "18px",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f9fafb", padding: 32 }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
          2025.12.12 체크박스 UI 시안 (네오다임)
        </h1>
        <p style={{ color: "#6b7280", marginBottom: 24 }}>
          최대 {MAX_SELECTION}개까지 선택 가능하도록 만들었습니다.
        </p>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            borderBottom: "1px solid #e5e7eb",
            paddingBottom: "12px",
            marginBottom: "12px",
            gap: "12px",
          }}
        >
          <button
            onClick={() => setActiveTab("option1")}
            style={tabStyle(activeTab === "option1")}
          >
            1안 (체크 불가능한 옵션의 경우 비활성화)
          </button>
          <button
            onClick={() => setActiveTab("option2")}
            style={tabStyle(activeTab === "option2")}
          >
            2안 (체크 불가능할 시 모달 띄우기)
          </button>
        </div>

        <div style={{ background: "#fff", padding: 32, borderRadius: 12 }}>
          <div style={{ marginTop: 16 }}>
            <div
              style={{
                fontSize: "20px",
                fontWeight: "500",
                paddingBottom: "20px",
              }}
            >
              당사의 제품을 만족스럽다고 느끼신 이유는 무엇입니까? (최대 2개
              선택)
            </div>
            {items.map((item) => {
              const checked =
                activeTab === "option1"
                  ? option1Checked.includes(item.id)
                  : option2Checked.includes(item.id);

              const disabled =
                activeTab === "option1" &&
                !checked &&
                option1Checked.length >= MAX_SELECTION;

              return (
                <div>
                  <label
                    key={item.id}
                    style={{
                      ...cardStyle,
                      opacity: disabled ? 0.7 : 1,
                      cursor: disabled ? "auto" : "pointer",
                      fontWeight: disabled ? 400 : 500,
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={disabled}
                      onChange={() =>
                        activeTab === "option1"
                          ? handleOption1Change(item.id)
                          : handleOption2Change(item.id)
                      }
                      style={{
                        accentColor: "#000",
                        width: "16px",
                        height: "16px",
                      }}
                    />
                    <div style={{ marginBottom: "2px" }}>{item.label}</div>
                  </label>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                background: "#fff",
                padding: 24,
                borderRadius: 12,
                width: 360,
                height: 180,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 500,
                  marginBottom: 24,
                  textAlign: "center",
                  paddingTop: "40px",
                }}
              >
                최대 {MAX_SELECTION}개까지만 선택할 수 있습니다.
              </div>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  width: "100%",
                  padding: "16px 0",
                  background: "black",
                  color: "#fff",
                  fontWeight: "600",
                  borderRadius: 8,
                  border: "none",
                  cursor: "pointer",
                }}
              >
                확인
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
