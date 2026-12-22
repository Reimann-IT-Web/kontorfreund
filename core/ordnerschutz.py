"""Datenordner unter Windows vor anderen Konten desselben Rechners schützen.

Der Ordner erbt seine Rechte vom Benutzerordner. Meist dürfen dort nur der Benutzer,
Administratoren und das System lesen; manche Programme geben aber weiteren Konten
Leserechte auf ganz AppData. `schuetzen` nimmt den Datenordner deshalb einmal aus der
Vererbung. Zugriff behalten der Benutzer, Administratoren und das System, neue Dateien
und Ordner darin erben diese Rechte.

Rechte, die jemand danach oder ausdrücklich für diesen Ordner vergibt, bleiben: Ein Ordner
ohne geerbte Rechte wird nicht mehr angefasst. Aufgerufen nur für den Datenordner im
Benutzerordner (kontorfreund.py), nie für einen selbst gewählten oder den der portablen
Fassung: Die liegen vielleicht auf einem USB-Stick oder Netzlaufwerk und sollen auch an
anderen Rechnern aufgehen. Unter macOS und Linux setzt config/settings.py die Rechte.

Ohne Django, weil das Startprogramm es davor braucht.
"""

import csv
import os
import subprocess
import sys
import tempfile
from pathlib import Path

# Feste Kennungen, weil die Namen von der Sprache von Windows abhängen.
SYSTEM = "S-1-5-18"
ADMINISTRATOREN = "S-1-5-32-544"


def _windows(programm, *argumente):
    """Ein Programm aus dem Systemordner ausführen; liefert seine Ausgabe."""
    pfad = Path(os.environ.get("SYSTEMROOT", r"C:\Windows")) / "System32" / programm
    return subprocess.run(  # noqa: S603 – feste Programme von Windows
        [str(pfad), *argumente],
        capture_output=True,
        text=True,
        encoding="oem",
        errors="replace",
        timeout=60,
        check=True,
        creationflags=subprocess.CREATE_NO_WINDOW,
    ).stdout


def _erbt(ordner):
    """Ob der Ordner Rechte erbt; icacls kennzeichnet sie in jeder Sprache mit (I)."""
    return "(I)" in _windows("icacls.exe", str(ordner)).replace(str(ordner), "")


def _benutzer():
    zeile = next(
        csv.reader([_windows("whoami.exe", "/user", "/fo", "csv", "/nh").strip()])
    )
    if not zeile[-1].startswith("S-1-"):
        raise ValueError("Kennung des Benutzers nicht gefunden")
    return zeile[-1]


def _beschreibbar(ordner):
    try:
        with tempfile.TemporaryFile(dir=ordner):
            return True
    except OSError:
        return False


def schuetzen(ordner):
    """Andere Konten aussperren. Liefert, ob etwas geändert wurde.

    Scheitert es, startet Kontorfreund trotzdem, mit den bisherigen Rechten.
    """
    if sys.platform != "win32":
        return False
    try:
        if not _erbt(ordner):
            return False
        rechte = [f"*{k}:(OI)(CI)F" for k in (_benutzer(), SYSTEM, ADMINISTRATOREN)]
        _windows("icacls.exe", str(ordner), "/inheritance:r", "/grant:r", *rechte, "/q")
        if not _beschreibbar(ordner):
            _windows("icacls.exe", str(ordner), "/inheritance:e", "/q")
            return False
    except (OSError, ValueError, StopIteration, subprocess.SubprocessError) as fehler:
        print(f"Der Datenordner ließ sich nicht schützen: {fehler}")
        return False
    return True
