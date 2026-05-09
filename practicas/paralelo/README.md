## Paralelo / Concurrencia

Node no hace CPU paralelo por defecto (un solo thread para JS) pero sí puede:
- Solapar I/O.
- Usar Worker Threads para CPU-bound.
- Limitar concurrencia para no saturar.

Ejercicios:
1. Paralelizar operaciones I/O (Promise.all).
2. Implementar limitación de concurrencia (pool simple).
3. (Opcional) Worker Thread para cálculo pesado.
