'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ChevronLeft, Share, MapPin, Check, Clock } from 'lucide-react';
import styles from './page.module.css';

export default function ProjectDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const [isLoading, setIsLoading] = useState(true);

  const projectId = params?.id || 'PROJ-2024-000';

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <main className={styles.mainContainer}>
        <div className={styles.skeletonPulse} style={{ height: '60px', borderBottom: '1px solid #e2e8f0' }}></div>
        <div className={styles.skeletonPulse} style={{ height: '140px', margin: '1rem', borderRadius: '1rem' }}></div>
        <div className={styles.skeletonPulse} style={{ height: '400px', margin: '1rem', borderRadius: '1rem' }}></div>
      </main>
    );
  }

  return (
    <main className={styles.mainContainer}>
      <nav className={styles.topNav}>
        <button className={styles.navButton} onClick={() => router.push('/')} aria-label="Volver">
          <ChevronLeft size={20} />
        </button>
        <h1 className={styles.navTitle}>Estado de Proyecto</h1>
        <button className={styles.navButton} onClick={() => alert('Compartiendo proyecto...')} aria-label="Compartir">
          <Share size={18} />
        </button>
      </nav>

      <div className={styles.contentGrid}>
        <div className={styles.leftColumn}>
          <header className={styles.header}>
            <div className={styles.badgeWrapper}>
              <span className={styles.badge}>
                ID: #{projectId as string}
              </span>
            </div>
            <h2 className={styles.title}>
              Reposición de Pavimento y Aceras, Sector Centro Histórico
            </h2>
            <p className={styles.location}>
              <MapPin size={16} />
              Comuna de Valdivia
            </p>
          </header>

          <footer className={styles.footer}>
            <button className={styles.btnPrimary} onClick={() => alert('Abriendo documentos compartidos...')}>
              Ver Documentos Adjuntos
            </button>
            <button className={styles.btnSecondary} onClick={() => alert('Abriendo cliente de correo...')}>
              Contactar Analista
            </button>
            <p className={styles.lastUpdated}>
              Actualizado hace 15 minutos
            </p>
          </footer>
        </div>

        <div className={styles.rightColumn}>
          <section className={styles.timelineSection}>
            <div className={styles.bentoCard}>
              <h3 className={styles.sectionTitle}>Línea de Tiempo de Gestión</h3>
              
              <div className={styles.timelineContainer}>
                <div className={styles.timelineTrack}></div>
                
                <div className={styles.timelineList}>
                  {/* Item 1 */}
                  <div className={styles.timelineItem}>
                    <div className={`${styles.nodeIconWrapper} ${styles.nodeCompleted}`}>
                      <Check size={16} strokeWidth={3} />
                    </div>
                    <div className={styles.itemContent}>
                      <p className={styles.stepTitleCompleted}>1. Recepción</p>
                      <h4 className={styles.stepSubtitle}>Oficina de Partes Gobierno Regional</h4>
                      <p className={styles.stepDesc}>15 de Enero, 2024 - 09:30 AM</p>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className={styles.timelineItem}>
                    <div className={`${styles.nodeIconWrapper} ${styles.nodeCompleted}`}>
                      <Check size={16} strokeWidth={3} />
                    </div>
                    <div className={styles.itemContent}>
                      <p className={styles.stepTitleCompleted}>2. Derivación</p>
                      <h4 className={styles.stepSubtitle}>División de Planificación (DIPLADE)</h4>
                      <p className={styles.stepDesc}>17 de Enero, 2024 - 14:15 PM</p>
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className={styles.timelineItem}>
                    <div className={`${styles.nodeIconWrapper} ${styles.nodeCompleted}`}>
                      <Check size={16} strokeWidth={3} />
                    </div>
                    <div className={styles.itemContent}>
                      <p className={styles.stepTitleCompleted}>3. Evaluación Estratégica</p>
                      <h4 className={styles.stepSubtitle}>Estado: Evaluación aprobada</h4>
                      <p className={styles.stepDescItalic}>Analizado bajo Plan de Desarrollo Regional.</p>
                    </div>
                  </div>

                  {/* Item 4 */}
                  <div className={styles.timelineItem}>
                    <div className={`${styles.nodeIconWrapper} ${styles.nodeCompleted}`}>
                      <Check size={16} strokeWidth={3} />
                    </div>
                    <div className={styles.itemContent}>
                      <p className={styles.stepTitleCompleted}>4. Aprobación Estratégica</p>
                      <h4 className={styles.stepSubtitle}>Visado por Jefatura DIPLADE</h4>
                      <p className={styles.stepDesc}>22 de Enero, 2024</p>
                    </div>
                  </div>

                  {/* Item 5 - ACTIVE */}
                  <div className={styles.timelineItem}>
                    <div className={`${styles.nodeIconWrapper} ${styles.nodeActive}`}>
                      <span className={styles.pingAnimation}></span>
                      <Clock size={16} style={{position: 'relative', zIndex: 20}} />
                    </div>
                    <div className={styles.itemContent}>
                      <p className={styles.stepTitleActive}>5. Derivación</p>
                      <h4 className={styles.stepSubtitle}>Infraestructura y Transporte (DIT)</h4>
                      <p className={styles.stepDescActive}>En proceso - Recibido el 25 de Enero</p>
                    </div>
                  </div>

                  {/* Item 6 */}
                  <div className={styles.timelineItem}>
                    <div className={`${styles.nodeIconWrapper} ${styles.nodePending}`}>
                      <div className={styles.nodePendingDot}></div>
                    </div>
                    <div className={`${styles.itemContent} ${styles.itemContentPending}`}>
                      <p className={styles.stepTitlePending}>6. Evaluación Técnica</p>
                      <h4 className={styles.stepSubtitle}>Revisión de Proyecto</h4>
                      <p className={styles.stepDesc}>Pendiente de asignación de Analista</p>
                    </div>
                  </div>

                  {/* Item 7 */}
                  <div className={styles.timelineItem}>
                    <div className={`${styles.nodeIconWrapper} ${styles.nodePending}`}>
                      <div className={styles.nodePendingDot}></div>
                    </div>
                    <div className={`${styles.itemContent} ${styles.itemContentPending}`}>
                      <p className={styles.stepTitlePending}>7. Aprobación Técnica</p>
                      <h4 className={styles.stepSubtitle}>RS GORE (Recomendación Satisfactoria)</h4>
                      <p className={styles.stepDesc}>Pendiente</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
