import './Main.css'
import * as data from '../../data/data.json';

function Main({ id }: { id: string }) {

  return (
    <>
      <div id={id} className="main">
        <div className="main_subtitle">{data.profession}</div>
        <div className="main_title">{data.name}</div>
        <div className="main_description">{data.description}</div>
      </div>
    </>
  )
}

export default Main
