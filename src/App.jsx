
import { useState, useEffect } from 'react';
import axios from 'axios';

import { CastCard } from './components/CastCard';

import './App.css';

const ACTRESSES_URL = 'https://lanciweb.github.io/demo/api/actresses/';
const ACTORS_URL = 'https://lanciweb.github.io/demo/api/actors/';

export const App = () => {

  const [actresses, setActresses] = useState([]);
  const [actors, setActors] = useState([]);

  useEffect(() => {

    axios.get(ACTRESSES_URL)
      .then(res => {
        console.log(res.data);
        setActresses(res.data);
      })
      .catch(err => {
        console.error(err);
      });

    axios.get(ACTORS_URL)
      .then(res => {
        console.log(res.data);
        setActors(res.data);
      })
      .catch(err => {
        console.error(err);
      });

  }, []);
    
  return (
    <>
      <h1>Cast Fetching</h1>

      <section className="cast-section">

        <h2>Actresses</h2>
        <div className="cast-list">

          {actresses.map(actress => (
            <CastCard
              key={actress.id}
              person={actress}
            />
          ))}

        </div>
      </section>

      <section className="cast-section">
        <h2>Actors</h2>

        <div className="cast-list">

          {actors.map(actor => (
            <CastCard
              key={actor.id}
              person={actor}
            />
          ))}

        </div>
      </section>

    </>
  );
};
