import React from 'react'
import styles from './PremiumLayout.module.css'

export interface PremiumLayoutProps {
  /** Left side of top bar */
  topBarLeft: React.ReactNode
  /** Center of top bar (e.g. "Project 3 — Step X of 8") */
  topBarCenter: React.ReactNode
  /** Right side of top bar (e.g. status badge) */
  topBarRight: React.ReactNode
  /** Context header below top bar */
  contextHeader: React.ReactNode
  /** Main workspace content (~70%) */
  main: React.ReactNode
  /** Secondary build panel (~30%) */
  buildPanel: React.ReactNode
  /** Proof footer at bottom */
  proofFooter: React.ReactNode
}

export function PremiumLayout({
  topBarLeft,
  topBarCenter,
  topBarRight,
  contextHeader,
  main,
  buildPanel,
  proofFooter,
}: PremiumLayoutProps) {
  return (
    <div className={styles.layout}>
      <header className={styles.topBar}>
        <div className={styles.topBarLeft}>{topBarLeft}</div>
        <div className={styles.topBarCenter}>{topBarCenter}</div>
        <div className={styles.topBarRight}>{topBarRight}</div>
      </header>
      <div className={styles.contextHeader}>{contextHeader}</div>
      <div className={styles.workspace}>
        <main className={styles.main}>{main}</main>
        <aside className={styles.buildPanel}>{buildPanel}</aside>
      </div>
      <footer className={styles.proofFooter}>{proofFooter}</footer>
    </div>
  )
}
