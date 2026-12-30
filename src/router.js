//router.js

"use strict";

import { supabase } from "./supabaseClient";

const routes = {};

const appContainer = document.getElementById("app");

let navigationId = 0;

export function addRoute(path, viewFn, protectedRoute = false) {
  routes[path] = {
    view: viewFn,
    protected: protectedRoute,
  };
}

function getPath() {
  return location.hash.slice(1) || "/";
}

async function render() {
  const currentNavigation = ++navigationId;
  const path = getPath();
  const route = routes[path];

  if (!route) {
    location.hash = "/login";
    alert("Route nicht definiert");
    return;
  }

  /*const view = routes[getPath()];
  if (!view) {
    location.replace("#/login");
    return;
  }
  view(appContainer);*/

  // Benutzerstatus überprüfen
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  // Veraltete Navigation nicht mehr ausführen
  if (currentNavigation !== navigationId) {
    return;
  }

  if (error) {
    console.error("Sessionprüfung:", error.message);
    console.error("Sessionprüfung:", error.status);
    console.error("Sessionprüfung:", error.__isAuthError);
  }

  // Geschützte Route ohne Anmeldung
  if (route.protected && !user) {
    location.hash = "/login";
    return;
  }

  // Angemeldete Benutzer von Login/Registrierung umleiten
  if (user && (path === "/login" || path === "/register")) {
    location.hash = "/loggedIn";
    return;
  }

  route.view(appContainer);
}

export function startRouter() {
  window.addEventListener("hashchange", render);

  supabase.auth.onAuthStateChange((event) => {
    if (event === "SIGNED_OUT") {
      if (location.hash !== "#/login") {
        location.hash = "/login";
      } else {
        render();
      }
    }
  });

  render();
}
