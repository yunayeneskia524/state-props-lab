import React, { useState } from 'react';

import Counter from './Counter';
import Greeting from './Greeting';
import Display from './Display';

function App() {

  const [sharedCount, setSharedCount] = useState(0);

  return (
    <div>

      <h1>State and Props Lab</h1>

      <Greeting name="Alice" />
      <Greeting name="Bob" />

      <Counter
        label="My Counter"
        onCountChange={setSharedCount}
      />

      <Display value={sharedCount} />

    </div>
  );
}

export default App;