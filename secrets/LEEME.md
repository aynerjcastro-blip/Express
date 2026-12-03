# Secretos

Cree aquí el archivo `db_password.txt` con la contraseña de PostgreSQL (una sola línea).
Este archivo está en `.gitignore` y **nunca** debe subirse al repositorio.

Linux / macOS / Git Bash:

    printf "Colegio_Segura_2026" > secrets/db_password.txt

Windows PowerShell:

    Set-Content -NoNewline -Path secrets/db_password.txt -Value "Colegio_Segura_2026"
