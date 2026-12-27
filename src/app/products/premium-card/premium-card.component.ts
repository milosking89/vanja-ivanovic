import { Component, computed, output } from '@angular/core';
import { PREMIUM, daysLeft, formatDayMonth, todayIso } from '../products.config';

/** Istaknuta kartica „Premium Astro članstvo” – cena se menja sama po datumu (PREMIUM.tiers). */
@Component({
  selector: 'app-premium-card',
  standalone: true,
  templateUrl: './premium-card.component.html',
  styleUrls: ['./premium-card.component.css'],
})
export class PremiumCardComponent {
  readonly join = output<string>();
  readonly p = PREMIUM;

  private readonly today = todayIso();

  /** Trenutno važeća rana cena (ili null = puna cena) */
  readonly activeTier = computed(() => this.p.tiers.find((t) => this.today <= t.until) ?? null);

  readonly price = computed(() => this.activeTier()?.price ?? this.p.fullPrice);
  readonly saving = computed(() => this.p.fullPrice - this.price());
  readonly daysLeft = computed(() => {
    const t = this.activeTier();
    return t ? daysLeft(t.until, this.today) : 0;
  });

  /** Stepenice cene za prikaz: prošle, aktivna, buduće + puna cena */
  readonly steps = computed(() => {
    const active = this.activeTier();
    const rows = this.p.tiers.map((t) => ({
      label: `do ${formatDayMonth(t.until)}`,
      price: t.price,
      state: this.today > t.until ? 'past' : t === active ? 'active' : 'next',
    }));
    rows.push({ label: 'puna cena', price: this.p.fullPrice, state: active ? 'next' : 'active' });
    return rows;
  });

  readonly deadlineText = computed(() => {
    const t = this.activeTier();
    if (!t) return '';
    const d = this.daysLeft();
    const when = d <= 1 ? 'samo još danas' : `još ${d} dana`;
    return `Ova cena važi ${when} – do ${formatDayMonth(t.until)}`;
  });

  /** „Dostupno još 2 mesta” / „još 1 mesto” / „još 5 mesta” */
  readonly spotsText = computed(() => {
    const n = this.p.spotsLeft;
    const word = n % 10 === 1 && n % 100 !== 11 ? 'mesto' : 'mesta';
    //return `Dostupno još ${n} ${word}`;
    return `RASPRODATO`; // trenutno je uvek rasprodato, pa ne prikazujemo broj
  });

  fmt(n: number): string {
    return n.toLocaleString('sr-RS') + ' ' + this.p.currency;
  }
}