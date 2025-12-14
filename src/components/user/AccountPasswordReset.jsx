export default function AccountPasswordReset() {
  return (
    <div class="account-info-wrapper">
      <div class="account-info-container">
        <div class="account-info-item">
          <div class="item-title space">현재 비밀번호</div>
          <input
            type="password"
            class="item-content current-pswrd"
            placeholder="현재 비밀번호를 입력해주세요."
          />
        </div>
        <div class="account-info-item">
          <div class="item-title space">새 비밀번호</div>
          <input
            type="password"
            class="item-content new-pswrd"
            placeholder="새로운 비밀번호를 입력해주세요."
          />
        </div>
        <div class="account-info-item">
          <div class="item-title space">새 비밀번호 확인</div>
          <input
            type="password"
            class="item-content new-pswrd-confirm"
            placeholder="새로운 비밀번호를 다시 입력해주세요."
          />
        </div>
        <div class="reset-password-confirm">확인</div>
      </div>
    </div>
  );
}
