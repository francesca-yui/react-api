import { useState, useEffect } from 'react';
import axios from 'axios';
import { ActressCard } from './components/ActressCard';
import './App.css';

const ENDPOINT = 'https://lanciweb.github.io/demo/api/actresses/';

export const App = () => {

  const [actresses, setActresses] = useState ([]);

  useEffect(() => {
    axios.get(ENDPOINT)
    .then(res => {
      console.log(res);
      console.log(res.data);
      setActresses(res.data);
    });
  }, []);

  return (
    <>
    <h1>Cast Fetching</h1>

    <div className="actresses">
      {actresses.map(actress => (
        <ActressCard
        key={actress.id}
        actress={actress}
        />
      ))}
    </div>

    </>
  );
};