const admin = require("firebase-admin");

// Carga del archivo de credenciales del service account

const serviceAccount = require("./serviceAccountKey.json");

// Inicializar el SDK de Firebase Admin

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

// TODO: pega aquí el token FCM que te dio la app Flutter

const deviceToken =
  "dvHiB2tRRSCj7w8_eZoqeu:APA91bEqJ0MGbZEl41kbugsMykjU6z-nYajvYW5Mm-Uw6kTLm5qNrAXSSMmbNeY7ukIVvSpwYp5eJ45fRRB5RrR9v7ny0Y4XcO5vvzdSiI81MJOpne47uvk";

async function sendPush() {
  const message = {
    token: deviceToken,

    notification: {
      title: "Hola desde Firebase Admin de Lizzy",

      body: "Este es un mensaje enviado con la API v",
    },

    data: {
      origen: "node-demo",

      tipo: "prueba",
    },
  };

  try {
    const response = await admin.messaging().send(message);

    console.log("✅ Mensaje enviado correctamente:", response);
  } catch (error) {
    console.error("❌ Error al enviar mensaje:", error);
  }
}

sendPush();
