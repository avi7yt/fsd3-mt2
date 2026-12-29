import { STUDENT_INFO } from '../constants/options'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-left">
          <span>Campus Lost &amp; Found Portal</span>
          <span className="footer-dot" aria-hidden="true">·</span>
          <span>{STUDENT_INFO.course}</span>
        </div>

        <div className="footer-student">
          <span>{STUDENT_INFO.name}</span>
          <span className="footer-dot" aria-hidden="true">|</span>
          <span className="footer-roll">Roll No: {STUDENT_INFO.rollNumber}</span>
        </div>
      </div>
    </footer>
  )
}
