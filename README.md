# Vianočný darček pre Terezku

Mobilný interaktívny vianočný pozdrav vytvorený pomocou Reactu, TypeScriptu a Vite.

## Lokálny vývoj

```sh
npm install
npm run dev
```

Vytvorenie produkčnej zostavy:

```sh
npm run build
npm run preview
```

## Encrypted PDF

Put the already encrypted PDF at:

`public/gift/Pre_Terezku_od_Jeziska.pdf`

The final button downloads that exact file. Before release, verify locally that the PDF:

- is encrypted with AES-256 PDF encryption,
- requires the password to open, not only to modify or print,
- is not corrupted, and
- does not contain plaintext data in the public repository.

Do not add the PDF password or an unencrypted PDF to Git. The React application contains no password or voucher information.

## GitHub Pages

1. Push the repository to the `main` branch.
2. In GitHub repository settings, open **Pages** and set **Source** to **GitHub Actions**.
3. The included workflow builds and deploys the site automatically.
4. Vite assets use relative project-subpath-safe paths.

The repository should remain private until release if needed. Keep the encrypted PDF and all source files only as agreed for the private gift.
