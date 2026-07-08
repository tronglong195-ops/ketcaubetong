import { Navigate, useParams } from "react-router-dom";
import { FormulaBlock } from "../../components/formulas/FormulaBlock";
import { getFormula } from "../../data/formulas/formulas";
import { getLesson } from "../../data/lessons/lessons";
import { getStandardReference } from "../../data/standards/tcvn5574";

export function LessonPage() {
  const { lessonId } = useParams();
  const lesson = lessonId ? getLesson(lessonId) : undefined;

  if (!lesson) {
    return <Navigate to="/lesson/beam-flexure-intro" replace />;
  }

  return (
    <article className="page lesson-page">
      <header className="page-heading lesson-heading">
        <span className="section-kicker">Lesson</span>
        <h1>{lesson.title}</h1>
        <p>{lesson.objective}</p>
      </header>

      <div className="lesson-layout">
        <main className="lesson-main">
          {lesson.sections.map((section) => (
            <section key={section.id} className="technical-panel lesson-section">
              <span className="section-kicker">{section.id}</span>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}

          <section className="technical-panel">
            <span className="section-kicker">Formula Library</span>
            <div className="formula-grid lesson-formulas">
              {lesson.formulas.map((formulaId) => {
                const formula = getFormula(formulaId);
                return formula ? <FormulaBlock key={formula.id} formula={formula} /> : null;
              })}
            </div>
          </section>
        </main>

        <aside className="lesson-side">
          <section className="technical-panel">
            <span className="section-kicker">Checklist</span>
            <ul className="check-list">
              {lesson.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="technical-panel">
            <span className="section-kicker">Lỗi thường gặp</span>
            <ul className="mistake-list">
              {lesson.commonMistakes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="technical-panel">
            <span className="section-kicker">Cơ sở tiêu chuẩn</span>
            <div className="standard-list">
              {lesson.standardReferenceIds.map((referenceId) => {
                const reference = getStandardReference(referenceId);
                return reference ? (
                  <div key={reference.id} className="standard-card">
                    <strong>{reference.topic}</strong>
                    <span>{reference.standard}</span>
                    <small>{reference.note}</small>
                  </div>
                ) : null;
              })}
            </div>
          </section>
        </aside>
      </div>
    </article>
  );
}
