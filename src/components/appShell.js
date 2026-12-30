//appShell.js

"use strict";

/*
 * DATEI: appShell.js
 *
 * AUFGABE:
 * Diese Datei erstellt das Grundgerüst unserer WebApp.
 *
 * Das Grundgerüst besteht aus:
 *
 * 1. Navbar  = Kopfzeile
 * 2. Sidebar = Seitennavigation
 * 3. Main    = Hauptbereich für unsere Seiten
 *
 * WICHTIG:
 * Die App-Shell soll nur einmal erstellt werden.
 *
 * Wenn wir innerhalb der WebApp navigieren,
 * soll nur der Inhalt des Hauptbereichs wechseln.
 */

/*
 * FUNCTION: ensureAppShell
 *
 * Das englische Wort "ensure" bedeutet:
 * "sicherstellen".
 *
 * Unsere Funktion stellt also sicher, dass
 * eine App-Shell vorhanden ist.
 *
 * PARAMETER:
 * rootElement
 *
 * Dies ist das HTML-Element, in dem unsere
 * gesamte Anwendung angezeigt werden soll.
 *
 * In unserem Fall ist das später:
 *
 * <div id="app"></div>
 *
 * Das Element wird von unserem Router übergeben.
 */

export function ensureAppShell(rootElement) {
  /*
   * SCHRITT A:
   * Prüfen, ob wir ein gültiges Element
   * erhalten haben.
   *
   * Das Ausrufezeichen ! bedeutet "NICHT".
   *
   * Wenn rootElement nicht vorhanden ist,
   * brechen wir mit einer Fehlermeldung ab.
   */

  if (!rootElement) {
    throw new Error("App-Shell konnte nicht erstellt werden: " + "Das Hauptelement wurde nicht gefunden.");
  }

  /*
   * SCHRITT B:
   * Prüfen, ob die App-Shell schon existiert.
   *
   * querySelector sucht ein HTML-Element.
   *
   * Das Zeichen # bedeutet:
   * Suche nach einer bestimmten ID.
   *
   * Beispiel:
   * #appShell sucht nach id="appShell".
   */

  let appShell = rootElement.querySelector("#appShell");

  /*
   * SCHRITT C:
   * Die App-Shell nur dann erstellen,
   * wenn sie noch nicht existiert.
   *
   * Dadurch verhindern wir, dass Navbar
   * und Sidebar bei jedem Seitenwechsel
   * neu aufgebaut werden.
   */

  if (!appShell) {
    /*
     * innerHTML fügt HTML-Code in ein
     * vorhandenes HTML-Element ein.
     *
     * Wir verwenden hier einen Template String.
     *
     * Ein Template String wird mit
     * Backticks (`) geschrieben.
     *
     * Vorteil:
     * Wir können HTML über mehrere Zeilen
     * lesbar schreiben.
     *
     * Der HTML-Code ist hier fest vorgegeben.
     * Wir fügen keine ungeprüften Benutzerdaten ein.
     */

    rootElement.innerHTML = `
      <div class="app-shell" id="appShell">

        <!--
          NAVBAR:
          Hier wird später unsere Navbar eingefügt.
        -->
        <header
          class="navbar"
          id="navbar">
        </header>


        <!--
          SIDEBAR:
          Hier wird später unsere Navigation eingefügt.
        -->
        <aside
          class="sidebar"
          id="sidebar">
        </aside>


        <!--
          OVERLAY:
          Diese Fläche liegt auf mobilen Geräten
          hinter der geöffneten Sidebar.

          Ein Klick darauf soll später
          die Sidebar wieder schließen.
        -->
        <button
          type="button"
          class="sidebar-backdrop"
          id="sidebarBackdrop"
          aria-label="Navigation schließen">
        </button>


        <!--
          MAIN:
          In diesem Bereich zeigt unser Router
          später die jeweils ausgewählte Seite an.
        -->
        <main
          class="main-content"
          id="page-content">
        </main>

      </div>
    `;

    /*
     * Nachdem wir das HTML eingefügt haben,
     * suchen wir die neu erstellte App-Shell.
     *
     * Die Variable appShell enthält anschließend
     * eine Referenz auf dieses HTML-Element.
     */

    appShell = rootElement.querySelector("#appShell");
  }

  /*
   * SCHRITT D:
   * Die wichtigsten HTML-Elemente zurückgeben.
   *
   * Mit "return" geben wir Werte an die
   * aufrufende Funktion zurück.
   *
   * Wir geben ein Objekt mit vier Eigenschaften
   * zurück:
   *
   * shell   = Gesamtes Grundgerüst
   * navbar  = Kopfbereich
   * sidebar = Seitennavigation
   * main    = Hauptbereich
   *
   * Diese Elemente werden später
   * von unseren anderen Dateien verwendet.
   */

  return {
    shell: appShell,

    navbar: appShell.querySelector("#navbar"),

    sidebar: appShell.querySelector("#sidebar"),

    main: appShell.querySelector("#page-content"),
  };
}
