import React from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { Bell, LayoutDashboard, PlusCircle, FileText } from 'lucide-react';

export default function Dashboard() {
  const projects = [
    {
      id: "PROJ-2024-089",
      title: "Electrificación rural sector Las Gaviotas",
      status: "En Evaluación",
      statusClass: styles.statusEval,
      progress: 45,
      stage: "Revisión Técnica",
      progressColor: "#f59e0b"
    },
    {
      id: "PROJ-2024-072",
      title: "Agua potable rural niebla",
      status: "Aprobado",
      statusClass: styles.statusApprove,
      progress: 100,
      stage: "Derivado a MIDESO",
      progressColor: "#2563eb"
    },
    {
      id: "PROJ-2024-105",
      title: "Posta rural de Los Molinos",
      status: "Presentado",
      statusClass: styles.statusPresent,
      progress: 15,
      stage: "Verificación de Documentación",
      progressColor: "#94a3b8"
    }
  ];

  return (
    <div className={styles.mainContainer}>
      <header className={styles.header}>
        <div className={styles.userBrand}>
          <div className={styles.avatar}>RM</div>
          <div className={styles.userInfo}>
            <span className={styles.userName}>Alcalde Valdivia</span>
            <span className={styles.userRole}>Autoridad Comunal</span>
          </div>
        </div>
        <button className={styles.bellButton} aria-label="Notificaciones">
          <Bell size={24} />
          <span className={styles.notificationDot}></span>
        </button>
      </header>

      <main style={{ paddingBottom: '80px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <section className={styles.metricGrid}>
          <MetricCard
            title="TOTAL DE PROYECTOS"
            value="15"
            subtitle="+4%"
            subtitleColor="#059669"
            subtitleBg="#d1fae5"
          />
          <MetricCard
            title="EVALUACIÓN PENDIENTE"
            value="5"
            subtitle="Requiere Acción"
            valueColor="#b45309"
          />
          <MetricCard
            title="APROBADOS"
            value="10"
            subtitle="Este Año Fiscal"
            valueColor="#2563eb"
          />
        </section>

        <section>
          <div className={styles.projectSectionTitle}>
            <h2>Proyectos Presentados</h2>
            <button className={styles.viewAll}>Ver Todo</button>
          </div>
          <div className={styles.projectList}>
            {projects.map((proj) => (
              <ProjectCard key={proj.id} project={proj} />
            ))}
          </div>
        </section>
      </main>

      <nav className={styles.bottomNav}>
        <button className={`${styles.navItem} ${styles.active}`}>
          <LayoutDashboard size={24} />
          <span>Panel</span>
        </button>
        <button className={styles.navItem}>
          <PlusCircle size={24} />
          <span>Nuevo Proyecto</span>
        </button>
        <button className={styles.navItem}>
          <FileText size={24} />
          <span>Informes</span>
        </button>
      </nav>
    </div>
  );
}

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  subtitleColor?: string;
  subtitleBg?: string;
  valueColor?: string;
}

function MetricCard({ title, value, subtitle, subtitleColor = "#94a3b8", subtitleBg = "transparent", valueColor = "#0f172a" }: MetricCardProps) {
  return (
    <div className={styles.card}>
      <span className={styles.cardTitle}>{title}</span>
      <div className={styles.cardValue}>
        <span style={{ color: valueColor }}>{value}</span>
        <span
          style={{
            fontSize: '0.75rem',
            fontWeight: 500,
            color: subtitleColor,
            backgroundColor: subtitleBg,
            padding: subtitleBg !== 'transparent' ? '0.125rem 0.375rem' : 0,
            borderRadius: '0.25rem'
          }}
        >
          {subtitle}
        </span>
      </div>
    </div>
  );
}

interface ProjectData {
  id: string;
  title: string;
  status: string;
  statusClass: string;
  progress: number;
  stage: string;
  progressColor: string;
}

function ProjectCard({ project }: { project: ProjectData }) {
  return (
    <Link href={`/projects/${project.id}`} style={{textDecoration: 'none', color: 'inherit'}}>
      <div className={styles.projectCard}>
        <div className={styles.projectCardHeader}>
          <div>
            <h3 className={styles.projectCardTitle}>{project.title}</h3>
            <p className={styles.projectCardId}>ID: {project.id}</p>
          </div>
          <span className={`${styles.statusBadge} ${project.statusClass}`}>
            {project.status}
          </span>
        </div>
        <div className={styles.progressBarWrapper}>
          <div
            className={styles.progressBarFill}
            style={{ width: `${project.progress}%`, backgroundColor: project.progressColor }}
          ></div>
        </div>
        <div className={styles.projectFooter}>
          <span className={styles.projectStage}>Etapa Actual: {project.stage}</span>
          <span className={styles.projectPercent}>
            {project.progress === 100 ? "Finalizado" : `${project.progress}% Completado`}
          </span>
        </div>
      </div>
    </Link>
  );
}
