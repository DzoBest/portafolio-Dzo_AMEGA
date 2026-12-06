import React, {useState} from 'react';
import MensajeIngles from './../language/en.json';
import MensajeFrances from './../language/fr.json';
import {IntlProvider} from 'react-intl';

const langContext = React.createContext();


const LangProvider = ({children}) => {
    const storedLanguage = localStorage.getItem('lang');
    const initialLocale = storedLanguage === 'fr-FR' || storedLanguage === 'es-ES'
        ? 'fr-FR'
        : 'en-US';
    const [locale, setLocale] = useState(initialLocale);
    const [mensaje, setMensaje] = useState(
        initialLocale === 'fr-FR' ? MensajeFrances : MensajeIngles
    );

    const selectLanguage = (language) =>{
        switch (language) {
            case 'fr-FR':
                setMensaje(MensajeFrances);
                setLocale('fr-FR');
                localStorage.setItem('lang', 'fr-FR');
                break;
            case 'en-US':
                setMensaje(MensajeIngles);
                setLocale('en-US');
                localStorage.setItem('lang', 'en-US');
                break;
            default:
                setMensaje(MensajeIngles);
                setLocale('en-US');
                localStorage.setItem('lang', 'en-US');
        }
    }
    return (
        <langContext.Provider value={{selectLanguage: selectLanguage}}>
            <IntlProvider locale={locale} messages={mensaje}>
                {children}
            </IntlProvider>
        </langContext.Provider>
    );
};

export {LangProvider, langContext};