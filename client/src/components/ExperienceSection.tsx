import { Card } from "@/components/ui/card";
import { Music, Users, Drum, Award } from "lucide-react";

const experiences = [
  {
    icon: Music,
    title: "10+ Years",
    description: "Playing music instruments",
  },
  {
    icon: Drum,
    title: "5+ Years",
    description: "Percussion instruments",
  },
  {
    icon: Users,
    title: "30+ Band Performances",
    description: "Collaborative performances",
  },

  {
    icon: Award,
    title: "10+ Awards",
    description: "Music competition awards",
  },
];

const skills = [
  {
    category: "Drums & Percussion",
    items: [
      "Acoustic Drum Kit",
      "Traditional Indian Percussions",
      "Parai-Indian Hand Drum",
    ],
  },
  { category: "Musical Styles", items: ["Rock", "Classical", "Indian Folk"] },
  {
    category: "Technical Skills",
    items: [
      "AI App Development",
      "Video Editing",
      "Audio Engineering & Production",
      "Mixing",
    ],
  },
  {
    category: "Other Skills",
    items: ["Music Theory", "Composition", "Improvisation"],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p
            className="text-primary font-semibold text-sm uppercase tracking-wider mb-3"
            data-testid="text-experience-label"
          >
            Skills & Experience
          </p>
          <h2
            className="font-display font-bold text-4xl md:text-5xl mb-4"
            data-testid="text-experience-title"
          >
            Musical Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 max-w-6xl mx-auto">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <Card
                key={index}
                className="p-6 text-center"
                data-testid={`card-stat-${index}`}
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3
                  className="font-display font-bold text-2xl mb-1"
                  data-testid={`text-stat-value-${index}`}
                >
                  {exp.title}
                </h3>
                <p
                  className="text-sm text-muted-foreground"
                  data-testid={`text-stat-label-${index}`}
                >
                  {exp.description}
                </p>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {skills.map((skillGroup, index) => (
            <div key={index} data-testid={`skill-group-${index}`}>
              <h3
                className="font-display font-bold text-lg mb-4"
                data-testid={`text-skill-category-${index}`}
              >
                {skillGroup.category}
              </h3>
              <ul className="space-y-2">
                {skillGroup.items.map((skill, skillIndex) => (
                  <li
                    key={skillIndex}
                    className="text-muted-foreground flex items-center gap-2"
                    data-testid={`text-skill-${index}-${skillIndex}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
