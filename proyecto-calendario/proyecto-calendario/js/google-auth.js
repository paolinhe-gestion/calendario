const CLIENT_ID = "829631447582-nhbvgujl0tlqrooj2gju7cie7633a6ft.apps.googleusercontent.com";
const API_KEY = "AIzaSyBBjzZasFB5qhZcE9Uz1unXkcgq_GiOc-U";
const DISCOVERY_DOCS = ["https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest"];
const SCOPES = "https://www.googleapis.com/auth/calendar.events";
https://www.googleapis.com/auth/drive.file";

function handleClientLoad() {
  gapi.load('client:auth2', initClient);
}

function initClient() {
  gapi.client.init({
    apiKey: API_KEY,
    clientId: CLIENT_ID,
    discoveryDocs: DISCOVERY_DOCS,
    scope: SCOPES
  }).then(() => {
    console.log("Google API initialized");
  });
}

function signIn() { gapi.auth2.getAuthInstance().signIn(); }
function signOut() { gapi.auth2.getAuthInstance().signOut(); }
