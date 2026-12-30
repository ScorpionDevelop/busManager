//loggedIn.js

import { supabase } from "../supabaseClient";
export function initloggedIn(appContainer) {
  appContainer.innerHTML = `<h1 class="text-center margin-top-48">Bus-Manager</h1>
  
  
     
<main class="main">
          <h3 class="menue-heading padding-l-32 margin-bottom-24">Mitgliederbereich</h3>
          <div class="menue padding-l-24">
            <!-- *** -->
            <div class="action-card">
              <div class="action-icon">
                <i class="fa-solid fa-ticket"></i>
              </div>

              <h3>Ticketbörse</h3>

              <p>Bustickets kaufen, verkaufen oder tauschen.</p>

              <button>Öffnen</button>
            </div>
            <!-- *** -->
            <div class="action-card">
              <div class="action-icon">
                <i class="fa-solid fa-ticket"></i>
              </div>

              <h3>Veranstaltungen</h3>

              <p>Anstehende Veranstaltungen ansehen</p>

              <button>Öffnen</button>
            </div>
            <!-- *** -->
            <div class="action-card">
              <div class="action-icon">
                <i class="fa-solid fa-ticket"></i>
              </div>

              <h3>Mein Bereich</h3>

              <p>Eigene Daten, Einstellungen, usw.</p>

              <button>Öffnen</button>
            </div>
          </div>
        </div>
      </main>

     
     <button id="toLoginButton" class="button-custom2" type="button">Zum Login</button>
          
          
    
      `;

  document.getElementById("toLoginButton").addEventListener("click", () => {
    logout();
    location.hash = "/login";
  });
}

async function logout() {
  const { error } = await supabase.auth.signOut();
  console.warn("LOGOUT");

  if (error) {
    console.error(error);
    return;
  }
  // result.innerHTML = "Erfolgreich abgemeldet";
}
