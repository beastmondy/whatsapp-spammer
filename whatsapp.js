(async () => {
  const message = prompt("Enter your message");
  const counter = parseInt(prompt("How many times?", "10"), 10);

  if (!message || !Number.isInteger(counter) || counter < 1) return;

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  async function getSendButton() {
    for (let i = 0; i < 50; i++) {
      const title = [...document.querySelectorAll("footer svg title")].find(
        (el) => el.textContent === "ic-send-filled",
      );

      const button = title?.closest('button, [role="button"]');

      if (button) return button;

      await sleep(100);
    }

    return null;
  }

  for (let i = 0; i < counter; i++) {
    const textbox = document.querySelector('footer [contenteditable="true"]');

    if (!textbox) {
      console.error("Textbox not found.");
      break;
    }

    textbox.focus();
    document.execCommand("insertText", false, message);

    const sendButton = await getSendButton();

    if (!sendButton) {
      console.error("Send button not found.");
      break;
    }

    sendButton.click();
    console.log(`Message ${i + 1}/${counter} sent`);

    await sleep(1000);
  }
})();
