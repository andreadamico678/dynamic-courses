import {
  Activity,
  ArrowUpRight,
  Blocks,
  CircuitBoard,
  Compass,
  Cpu,
  GraduationCap,
  Plane,
  type LucideIcon,
} from 'lucide-react';

interface HubCourse {
  slug: string;
  href: string;
  title: string;
  lang?: string;
  icon: LucideIcon;
}

const BACHELOR_LIST: HubCourse[] = [
  {
    slug: 'systems-theory',
    href: '/dynamic-courses/systems-theory/',
    title: 'Linear Systems Theory',
    lang: 'EN',
    icon: Activity,
  },
  {
    slug: 'elettronica',
    href: '/dynamic-courses/elettronica/',
    title: 'Elettronica',
    lang: 'IT',
    icon: CircuitBoard,
  },
  {
    slug: 'computer-architecture',
    href: '/dynamic-courses/computer-architecture/',
    title: 'Computer Architecture',
    lang: 'EN',
    icon: Cpu,
  },
  {
    slug: 'software-engineering',
    href: '/dynamic-courses/software-engineering/',
    title: 'Ingegneria del Software',
    lang: 'IT',
    icon: Blocks,
  },
];

const MASTER_SEMESTERS = [
  { label: 'S1 · Foundations', href: '/dynamic-courses/master/#semester-1' },
  { label: 'S2 · Drone Systems', href: '/dynamic-courses/master/#semester-2' },
  { label: 'S3 · Flagship & Electives', href: '/dynamic-courses/master/#semester-3' },
  { label: 'S4 · Thesis', href: '/dynamic-courses/master/#semester-4' },
];

export default function HomeHub() {
  return (
    <div className="dc-hub">
      <section className="dc-hub-section" id="bachelor">
        <div className="dc-hub-heading">
          <GraduationCap size={16} strokeWidth={1.8} aria-hidden="true" />
          <h2>Bachelor &mdash; UniCT L-8</h2>
        </div>

        <div className="dc-hub-grid">
          {BACHELOR_LIST.map((course) => {
            const Icon = course.icon;
            return (
              <a
                key={course.slug}
                className="dc-hub-card dc-course-card"
                data-course={course.slug}
                href={course.href}
              >
                <span className="dc-hub-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <div className="dc-hub-body">
                  <div className="dc-hub-title-row">
                    <h3>{course.title}</h3>
                    {course.lang && <span className="dc-hub-meta">{course.lang}</span>}
                  </div>
                </div>
                <ArrowUpRight className="dc-hub-arrow" size={16} strokeWidth={1.8} aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </section>

      <section className="dc-hub-section" id="master">
        <div className="dc-hub-heading">
          <Compass size={16} strokeWidth={1.8} aria-hidden="true" />
          <h2>Master &mdash; SDU Odense</h2>
        </div>

        <div className="dc-hub-grid dc-hub-grid--single">
          <a
            className="dc-hub-card dc-course-card"
            data-course="master"
            href="/dynamic-courses/master/"
          >
            <span className="dc-hub-icon" aria-hidden="true">
              <Plane size={18} strokeWidth={1.8} />
            </span>
            <div className="dc-hub-body">
              <div className="dc-hub-title-row">
                <h3>MSc Robot Systems: Drones &amp; Autonomous Systems</h3>
              </div>
            </div>
            <ArrowUpRight className="dc-hub-arrow" size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>

        <div className="dc-hub-pills" aria-label="Jump to SDU semester">
          {MASTER_SEMESTERS.map((sem) => (
            <a key={sem.href} href={sem.href}>
              {sem.label}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
