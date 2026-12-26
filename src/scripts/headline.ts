/** 最初の画面の見出しを、center（画面の中央を 0、右端を 0.5 とした位置）に近い文字から順に弾ませる。 */
export function bounceHeadline(center: number): void {
  for (const letter of document.querySelectorAll<HTMLElement>('.hero h1 i')) {
    const { left, width } = letter.getBoundingClientRect()
    const distance = Math.abs((left + width / 2) / innerWidth - 0.5 - center)
    letter.animate(
      [
        { transform: 'none' },
        { transform: `translateY(-0.3em) rotate(${distance > 0.3 ? -7 : 6}deg)`, easing: 'cubic-bezier(.4,0,1,1)' },
        { transform: 'translateY(0.04em) scaleY(0.9)' },
        { transform: 'none' },
      ],
      { duration: 620, delay: distance * 420, easing: 'cubic-bezier(0,.7,.3,1)' },
    )
  }
}
