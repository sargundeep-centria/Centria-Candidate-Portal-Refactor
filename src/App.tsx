import React from 'react'
import { Provider } from 'react-redux'
import RootComponent from './RootComponent'
import { store } from './store/reducers/store'
import { PageLoader } from '@components/index'

// Wrapper component to use Redux hook
const AppContent: React.FC = () => {
    return (
        <>
            <RootComponent />
            <PageLoader />
        </>
    );
};

const App: React.FC = () => {
    return (
        <Provider store={store}>
            <AppContent />
        </Provider>
    )
}

export default App
