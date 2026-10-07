import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ContributionSection {
  number: string;
  title: string;
  description: string;
  extra?: string;
  image: string;
  imageAlt: string;
  points?: string[];
}

@Component({
  selector: 'app-our-contribution',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './our-contribution.html',
  styleUrl: './our-contribution.css',
})
export class OurContribution {

  contributions: ContributionSection[] = [
    {
      number: '01',
      title: 'Compostable, always',
      description:
        'Every cup, straw and takeaway box is 100% compostable. Zero single-use plastic since day one.',
      extra:
        "Proud member of Zomato's Plastic Free Future Program.",
      image: 'assets/contribution/8.jpg',
      imageAlt: 'Compostable packaging and sustainability',
    },

    {
      number: '02',
      title: 'Community give-back',
      description:
        'We joined in hand with Homeless Foundation on 14th November 2025 on the streets of Delhi for homeless children, to celebrate the innocence, joy, and to highlight their rights to education, health and safety.',
      extra:
        "14th November is a special day marked in Indian history to honor the birth anniversary of the nation's first Prime Minister, Jawahar Lal Nehru, who was deeply fond of children.",
      image: 'assets/contribution/4.jpg',
      imageAlt: 'Community give-back initiative',
    },

    {
      number: '03',
      title: 'Zero-waste kitchen',
      description:
        'To support environmental footprint and for social impact, we have a partnership with English Oven for bakery goods, to reduce wastage of unused and expired breads.',
      extra:
        'Recognized and certified as “Responsible recycler of used cooking oil” by BYUFUEL, supporting Eat Right India initiative.',
      image: 'assets/contribution/1.jpg',
      imageAlt: 'Zero waste kitchen initiative',
    },

    {
      number: '04',
      title: 'Promoting Sustainability in Neighborhood',
      description:
        'Moving one step closer to our "People & Planet First" mission, in Feb 2026 we signed a MoU with 3RZero Waste Management to participate in sustainability across Delhi/NCR!',
      extra:
        'Through this partnership, we are focusing on:',
      image: 'assets/contribution/2.jpg',
      imageAlt: 'Sustainability and waste management initiative',
      points: [
        'E-waste collection to keep harmful electronics out of landfills.',
        'Spreading awareness on sustainable living.',
        'Promoting waste reduction and resource efficiency in our daily operations.',
      ],
    },
  ];

}