
import { useState, useEffect } from 'react';
import axios from 'axios';

import { CastCard } from './components/CastCard';

import './App.css';

const ACTRESSES_URL = 'https://lanciweb.github.io/demo/api/actresses/';
const ACTORS_URL = 'https://lanciweb.github.io/demo/api/actors/';

export const App = () => {

  const [actresses, setActresses] = useState([]);
  const [actors, setActors] = useState([]);
  const [category, setCategory] = useState('all');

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

  let filteredCast = [...actresses, ...actors];

  if (category === 'actresses') {
    filteredCast = actresses;
  }

  if (category === 'actors') {
    filteredCast = actors;
  }

  return (
    <>
      <h1>Cast Fetching</h1>

      <div className="filters">
        <button
        className={category === 'all' ? 'active' : ''} 
        onClick={() => setCategory('all')}
        >
          All
        </button>

        <button 
        className={category === 'all' ? 'active' : ''} 
        onClick={() => setCategory('actresses')}
        >
          Actresses
        </button>

        <button 
        className={category === 'all' ? 'active' : ''}
        onClick={() => setCategory('actors')}
        >
          Actors
        </button>
      </div>
  
      <div className="cast-list">
  
        {filteredCast.map(person => (
          <CastCard
            key={person.id + '-' + person.name}
            person={person}
          />
        ))}
  
      </div>
    </>
  );
};
