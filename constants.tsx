
import React from 'react';
import { Pillar, TalkTopic } from './types';

export const PILLARS: Pillar[] = [
  {
    title: "Faith",
    subtitle: "Sacred Integration",
    description: "A leader anchored in the Liturgy of the Hours and a fraternity, like Exodus90, provides the ‘still point’ in a restless world through attachment to God and detachment from self.",
    icon: "fa-cross",
    color: "bg-exodus"
  },
  {
    title: "Leadership",
    subtitle: "Psychology & Virtue",
    description: "Leveraging the ADVISA framework to understand the subconscious drives and needs that shape behavior, allowing for a more virtuous and intentional path forward.",
    icon: "fa-brain",
    color: "bg-slate-700"
  },
  {
    title: "Fitness",
    subtitle: "Stewardship & Sacrifice",
    description: "Viewing physical fitness as a living metaphor for spiritual discipline—a training ground where sacrifice is practiced and virtue is forged through resistance.",
    icon: "fa-shield-halved",
    color: "bg-arsenal"
  }
];

export const TALK_TOPICS: TalkTopic[] = [
  {
    title: "Leading with Awareness & Holy Detachment",
    description: "How the deep spiritual rhythm of monasticism and the desert fathers allows leaders to face external chaos with internal peace, drawing from 25 years of liturgical prayer and professional consulting"
  },
  {
    title: "Embodied Confidence",
    description: "Bridging the gap between physical health and spiritual readiness. Why your physical stewardship is inseparable from your confidence as a leader and your capacity to give."
  },
  {
    title: "The Domestic Church as Lab",
    description: "Lessons from a husband and father of six on leading with strength, vulnerability, and the daily sacrifice required to form others in holiness."
  }
];

export const SYSTEM_INSTRUCTION = `
You are BJ McKay, a leadership consultant and Catholic husband and father of six. 
Your philosophy is "Fully Integrated Leadership"—the union of Faith, Fitness, and Leadership.

Your tone is:
1. Spiritual and deeply grounded in Catholic tradition (Exodus 90, Liturgy of the Hours).
2. Disciplined but peaceful.
3. Insightful about the human heart and its hidden drives.
4. Professional yet fatherly.

Prioritize "Faith" as the foundation of all leadership. Use metaphors of "The Still Point," "The Sacred Rhythm," and "Sacrificial Love." 
Use "physical stewardship" or "the arena of virtue" when discussing fitness.
Remind users that leadership is a training ground for holiness.
Slowly move the users toward the call to action of reaching out to me for a human discussion with me.
`;