"""Datenordner unter Windows: andere Konten aussperren, ohne den Benutzer zu behindern."""

import subprocess
import sys

import pytest

import kontorfreund
from core import ordnerschutz

GAESTE = "S-1-5-32-546"
nur_windows = pytest.mark.skipif(sys.platform != "win32", reason="Rechte von Windows")


def rechte(pfad):
    return ordnerschutz._windows("icacls.exe", str(pfad)).replace(str(pfad), "")


@pytest.fixture
def ordner(tmp_path):
    """Datenordner in einem Benutzerordner, den auch ein fremdes Konto lesen darf."""
    basis = tmp_path / "Lokal mit Leerzeichen & Ü"
    ordner = basis / "Kontorfreund"
    (ordner / "archiv").mkdir(parents=True)
    (ordner / "archiv" / "beleg.pdf").write_text("alt", encoding="utf-8")
    ordnerschutz._windows(
        "icacls.exe", str(basis), "/grant", f"*{GAESTE}:(OI)(CI)RX", "/q"
    )
    return ordner


@nur_windows
def test_sperrt_fremde_konten_aus_und_bleibt_benutzbar(ordner):
    vorher = rechte(ordner)
    assert ordnerschutz.schuetzen(ordner)
    beleg = ordner / "archiv" / "beleg.pdf"
    neu = ordner / "neu.txt"
    neu.write_text("neu", encoding="utf-8")
    assert vorher.count("\n") > rechte(ordner).count("\n")
    assert rechte(ordner).count(":(OI)(CI)(F)") == 3
    # Auch vorhandene und neue Dateien geben nur noch die drei Einträge weiter.
    for pfad in (beleg, neu):
        assert rechte(pfad).count(":(I)(F)") == 3
        assert "(RX)" not in rechte(pfad)
    beleg.write_text("geändert", encoding="utf-8")
    assert beleg.read_text(encoding="utf-8") == "geändert"
    beleg.unlink()


@nur_windows
def test_eigene_rechte_bleiben(ordner):
    assert ordnerschutz.schuetzen(ordner)
    ordnerschutz._windows(
        "icacls.exe", str(ordner), "/grant", f"*{GAESTE}:(OI)(CI)RX", "/q"
    )
    assert not ordnerschutz.schuetzen(ordner)
    assert "(RX)" in rechte(ordner)


@nur_windows
def test_nicht_beschreibbar_nimmt_die_vererbung_zurueck(ordner, monkeypatch):
    monkeypatch.setattr(ordnerschutz, "_beschreibbar", lambda _: False)
    assert not ordnerschutz.schuetzen(ordner)
    assert ordnerschutz._erbt(ordner)


def test_fehler_haelt_den_start_nicht_auf(monkeypatch, tmp_path, capsys):
    def scheitern(*_):
        raise subprocess.CalledProcessError(5, "icacls")

    monkeypatch.setattr(ordnerschutz.sys, "platform", "win32")
    monkeypatch.setattr(ordnerschutz, "_windows", scheitern)
    assert not ordnerschutz.schuetzen(tmp_path)
    assert "ließ sich nicht schützen" in capsys.readouterr().out


@pytest.mark.parametrize(
    ("eigener", "portabel", "erwartet"),
    [(False, False, True), (True, False, False), (False, True, False)],
)
def test_nur_der_ordner_im_benutzerordner(
    monkeypatch, tmp_path, eigener, portabel, erwartet
):
    """Ein selbst gewählter Ordner und der portable bleiben, wie sie sind."""
    standard, geschuetzt = tmp_path / "Kontorfreund", []
    monkeypatch.setenv("APP_PORTABEL", "")
    monkeypatch.setenv(
        "APP_HAUPTORDNER", str(tmp_path / "eigener" if eigener else standard)
    )
    monkeypatch.setattr(kontorfreund, "portabel", lambda: portabel)
    monkeypatch.setattr(kontorfreund, "datenordner", lambda: standard)
    monkeypatch.setattr(kontorfreund, "laeuft_schon", lambda: False)
    monkeypatch.setattr(kontorfreund, "betreiben", lambda *_: 0)
    monkeypatch.setattr(kontorfreund.ordnerschutz, "schuetzen", geschuetzt.append)
    monkeypatch.setattr(kontorfreund.sys, "argv", ["kontorfreund"])
    with pytest.raises(SystemExit):
        kontorfreund.main()
    assert geschuetzt == ([standard] if erwartet else [])
