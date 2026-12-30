import { useState, useEffect } from 'react';
import axios from 'axios';
import { CastCard } from './components/CastCard';
import { CastFilters } from './components/CastFilters';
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
        console.log('Actresses:', res.data);
        setActresses(res.data);
      })
      .catch(err => console.error(err));

    axios.get(ACTORS_URL)
      .then(res => {
        console.log('Actors:', res.data);
        setActors(res.data);
      })
      .catch(err => console.error(err));

  }, []);


  let filteredCast = [...actresses, ...actors];

  if (category === 'actresses') {
    filteredCast = actresses;
  } else if (category === 'actors') {
    filteredCast = actors;
  }

  const sortedCast = [...filteredCast].sort((a, b) => {

    const surnameA = a.name.split(' ').pop();
    const surnameB = b.name.split(' ').pop();
  
    return surnameA.localeCompare(surnameB, 'it');
  
  });

  return (
    <>
      <h1>Cast Fetching</h1>

      <CastFilters
        category={category}
        setCategory={setCategory}
      />

      <div className="cast-list">
        {sortedCast.map(person => (

          <CastCard
            key={person.id + '-' + person.name}
            person={person}
          />
        ))}
      </div>
    </>
  );
};
