import { RouterProvider } from 'react-router-dom';
import { router } from '../Router/router';
import { AppProviders } from '../AppProviders/appProviders';

export const App = (): JSX.Element => {
    return (
        <AppProviders>
            <RouterProvider router={router} />
        </AppProviders>
    );
};