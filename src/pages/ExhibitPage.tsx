import { useParams, Link } from 'react-router-dom';
import { getExhibitById } from '../utils/exhibitUtils';
import './ExhibitPage.css';

export function ExhibitPage() {
  const { id } = useParams<{ id: string }>();

  const exhibitId = Number(id);
  const exhibit = getExhibitById(exhibitId);

  if (!exhibit) {
    return (
      <div className="exhibit-page-error">
        <h2>Экспонат не найден</h2>
        <p>Возможно, он был удален или вы ввели неверный адрес.</p>
        <Link to="/catalog" className="back-button">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="exhibit-page">
      <div className="exhibit-container">
        
        <div className="exhibit-image-wrapper">
          <img src={exhibit.image} alt={exhibit.name} className="exhibit-image" />
        </div>

        <div className="exhibit-info">
          <span className="exhibit-category">{exhibit.category}</span>
          <h1 className="exhibit-title">{exhibit.name}</h1>
          
          <div className="exhibit-meta">
            <p><strong>Год/период:</strong> {exhibit.year}</p>
            <p><strong>Инвентарный номер:</strong> {exhibit.inventoryNumber}</p>
          </div>

          <p className="exhibit-description">{exhibit.description}</p>

          <Link to="/catalog" className="back-button">
            ← Вернуться в каталог
          </Link>
        </div>

      </div>
    </div>
  );
}
