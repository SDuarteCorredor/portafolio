// Nova, la asistente de BIMO Academy. Como en la academia, nunca está quieta:
// flota y parpadea (el cuadro de ojos cerrados se enciende un instante).
// Con "reducir movimiento" se queda en calma.
export function Nova({ className = '', mood = 'calma', label = 'Nova, la asistente de BIMO Academy' }) {
  return (
    <div className={`nova-float relative aspect-square ${className}`} role="img" aria-label={label}>
      <img src={`/bimo/nova-${mood}.webp`} alt="" width="384" height="384" className="absolute inset-0 h-full w-full" />
      {mood === 'calma' && (
        <img src="/bimo/nova-parpadeo.webp" alt="" width="384" height="384" className="nova-blink absolute inset-0 h-full w-full" />
      )}
    </div>
  )
}
