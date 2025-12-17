// AccountPasswordReset.jsx
import { useState } from "react";
import { fetchUpdateAccountPassword } from "../../http/user/userFetch";

export default function AccountPasswordReset() {
  const [currentPswrd, setCurrentPswrd] = useState("");
  const [newPswrd, setNewPswrd] = useState("");
  const [newPswrdConfirm, setNewPswrdConfirm] = useState("");

  const onResetConfirm = async () => {
    if (!currentPswrd || !newPswrd || !newPswrdConfirm) {
      alert("모든 값을 입력해야합니다.");
      return;
    }

    if (!newPswrd.match(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*]{8,16}$/)) {
      alert("비밀번호는 8~16자까지 가능하며 영문자와 숫자를 혼합해야합니다.");
      return;
    }

    if (newPswrd !== newPswrdConfirm) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    const formData = new FormData();
    formData.append("currentPswrd", currentPswrd);
    formData.append("newPswrd", newPswrd);
    formData.append("newPswrdConfirm", newPswrdConfirm);

    try {
      const result = await fetchUpdateAccountPassword(formData);
      alert(result.result);

      // 성공 시 입력값 초기화
      setCurrentPswrd("");
      setNewPswrd("");
      setNewPswrdConfirm("");
    } catch (err) {
      console.error("비밀번호 재설정 오류:", err);
      alert("비밀번호 재설정에 실패했습니다.");
    }
  };

  return (
    <div className="account-info-wrapper">
      <div className="account-info-container">
        <div className="account-info-item">
          <div className="item-title space">현재 비밀번호</div>
          <input
            type="password"
            className="item-content current-pswrd"
            placeholder="현재 비밀번호를 입력해주세요."
            value={currentPswrd}
            onChange={(e) => setCurrentPswrd(e.target.value)}
          />
        </div>

        <div className="account-info-item">
          <div className="item-title space">새 비밀번호</div>
          <input
            type="password"
            className="item-content new-pswrd"
            placeholder="새로운 비밀번호를 입력해주세요."
            value={newPswrd}
            onChange={(e) => setNewPswrd(e.target.value)}
          />
        </div>

        <div className="account-info-item">
          <div className="item-title space">새 비밀번호 확인</div>
          <input
            type="password"
            className="item-content new-pswrd-confirm"
            placeholder="새로운 비밀번호를 다시 입력해주세요."
            value={newPswrdConfirm}
            onChange={(e) => setNewPswrdConfirm(e.target.value)}
          />
        </div>

        <div className="reset-password-confirm" onClick={onResetConfirm}>
          확인
        </div>
      </div>
    </div>
  );
}
