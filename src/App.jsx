import React from 'react';
import { Provider } from 'react-redux';
import store from './app/store';
import ChatBoxMcp from './components/chatBoxMcp';


function App() {
  return (
    <Provider store={store}>
      <ChatBoxMcp />
    </Provider>
  );
}

export default App;
