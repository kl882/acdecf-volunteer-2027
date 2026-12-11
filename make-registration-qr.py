from pathlib import Path

import qrcode
from qrcode.constants import ERROR_CORRECT_H


FORM_URL = "https://kl882.github.io/acdecf-volunteer-2027/"
OUTPUT = Path(__file__).resolve().parent / "assets" / "acdecf-2027-volunteer-qr.png"


qr = qrcode.QRCode(
    version=None,
    error_correction=ERROR_CORRECT_H,
    box_size=24,
    border=4,
)
qr.add_data(FORM_URL)
qr.make(fit=True)
qr.make_image(fill_color="black", back_color="white").save(OUTPUT)

print(f"{FORM_URL} -> {OUTPUT}")
