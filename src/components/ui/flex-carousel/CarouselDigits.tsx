import './CarouselDigits.css'

const REEL_DIGITS = '9876543210'.split('')

export function CarouselDigits({ value }: { value: number }) {
  return (
    <span className="carousel-digits" aria-hidden="true">
      {String(value).padStart(2, '0').split('').map((digit, index) => (
        <span key={index} className="carousel-digit">
          <span className="carousel-digit-reel" style={{ transform: 'translateY(' + ((Number(digit) - 9) * 10) + '%)' }}>
            {REEL_DIGITS.map((number) => <span key={number}>{number}</span>)}
          </span>
        </span>
      ))}
    </span>
  )
}
