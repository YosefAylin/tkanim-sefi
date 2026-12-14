import { Link } from 'react-router-dom';
import type { CalculatorDef } from '../content/calculators';
import { getStandard } from '../content/standards';

export default function CalculatorCard({
  calculator,
}: {
  calculator: CalculatorDef;
}) {
  const standard = getStandard(calculator.standardId);

  return (
    <Link to={`/tools/${calculator.id}`} className="card calculator-card">
      <span className="card-kicker">{standard?.code ?? 'מחשבון'}</span>
      <h3>{calculator.title}</h3>
      <p>{calculator.description}</p>
      <span className="card-link">פתח מחשבון</span>
    </Link>
  );
}
