const idInstanceInput = document.getElementById("idInstance");
const apiTokenInstanceInput = document.getElementById("apiTokenInstance");
const apiResponse = document.getElementById("apiResponse");

const btnGetSettings = document.getElementById("btnGetSettings");
const btnGetStateInstance = document.getElementById("btnGetStateInstance");
const btnSendMessage = document.getElementById("btnSendMessage");
const btnSendFileByUrl = document.getElementById("btnSendFileByUrl");

function showResponse(data) {
  apiResponse.value = JSON.stringify(data, null, 2);
}

function showError(error) {
  apiResponse.value = `Ошибка:\n${error}`;
}

function getCredentials() {
  const idInstance = idInstanceInput.value.trim();
  const apiTokenInstance = apiTokenInstanceInput.value.trim();

  if (!idInstance || !apiTokenInstance) {
    throw new Error("Заполните idInstance и ApiTokenInstance");
  }

  return { idInstance, apiTokenInstance };
}

async function getSettings() {
  try {
    const { idInstance, apiTokenInstance } = getCredentials();

    const url = `https://api.green-api.com/waInstance${idInstance}/getSettings/${apiTokenInstance}`;

    const response = await fetch(url);
    const data = await response.json();

    showResponse(data);
  } catch (error) {
    showError(error.message);
  }
}

async function getStateInstance() {
  try {
    const { idInstance, apiTokenInstance } = getCredentials();

    const url = `https://api.green-api.com/waInstance${idInstance}/getStateInstance/${apiTokenInstance}`;

    const response = await fetch(url);
    const data = await response.json();

    showResponse(data);
  } catch (error) {
    showError(error.message);
  }
}

async function sendMessage() {
  try {
    const { idInstance, apiTokenInstance } = getCredentials();

    const phoneNumber = document.getElementById("phoneNumber").value.trim();
    const messageText = document.getElementById("messageText").value.trim();

    if (!phoneNumber || !messageText) {
      throw new Error("Заполните номер телефона и текст сообщения");
    }

    const url = `https://api.green-api.com/waInstance${idInstance}/sendMessage/${apiTokenInstance}`;

    const body = {
      chatId: `${phoneNumber}@c.us`,
      message: messageText
    };

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    const data = await response.json();

    showResponse(data);
  } catch (error) {
    showError(error.message);
  }
}

async function sendFileByUrl() {
  try {
    const { idInstance, apiTokenInstance } = getCredentials();

    const filePhoneNumber = document.getElementById("filePhoneNumber").value.trim();
    const fileUrl = document.getElementById("fileUrl").value.trim();

    if (!filePhoneNumber || !fileUrl) {
      throw new Error("Заполните номер телефона и ссылку на файл");
    }

    const url = `https://api.green-api.com/waInstance${idInstance}/sendFileByUrl/${apiTokenInstance}`;

    const body = {
      chatId: `${filePhoneNumber}@c.us`,
      urlFile: fileUrl,
      fileName: "file"
    };

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    const data = await response.json();

    showResponse(data);
  } catch (error) {
    showError(error.message);
  }
}

btnGetSettings.addEventListener("click", getSettings);
btnGetStateInstance.addEventListener("click", getStateInstance);
btnSendMessage.addEventListener("click", sendMessage);
btnSendFileByUrl.addEventListener("click", sendFileByUrl);