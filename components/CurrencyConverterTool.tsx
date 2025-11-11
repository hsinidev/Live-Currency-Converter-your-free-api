
import React, { useState, useEffect, useCallback } from 'react';

const COMMON_CURRENCIES = ["USD", "EUR", "JPY", "GBP", "AUD", "CAD", "CHF", "CNY", "HKD", "NZD", "SEK", "KRW", "SGD", "NOK", "MXN", "INR", "RUB", "ZAR", "TRY", "BRL"];

const CurrencyConverterTool: React.FC = () => {
    const [apiKey, setApiKey] = useState('');
    const [amount, setAmount] = useState<number | string>(1);
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('EUR');
    const [rates, setRates] = useState<{ [key: string]: number }>({ 'USD': 1, 'EUR': 0.93 }); // Mock initial rates
    const [convertedAmount, setConvertedAmount] = useState<string>('');
    const [rate, setRate] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>('Please enter your API key to fetch live exchange rates.');

    const fetchRates = useCallback(async () => {
        if (!apiKey) {
            setError('API Key is required to fetch live data.');
            return;
        }
        if (!fromCurrency) return;

        setIsLoading(true);
        setError(null);

        try {
            // Using a popular free API structure. User needs to sign up for a key.
            const response = await fetch(`https://v6.exchangerate-api.com/v6/${apiKey}/latest/${fromCurrency}`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData['error-type'] || 'Failed to fetch exchange rates. Check your API key or network.');
            }
            const data = await response.json();
            if (data.result === 'success') {
                setRates(data.conversion_rates);
            } else {
                throw new Error(data['error-type'] || 'API returned an error.');
            }
        } catch (e: any) {
            setError(e.message);
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    }, [apiKey, fromCurrency]);

    useEffect(() => {
        fetchRates();
    }, [fetchRates]);

    useEffect(() => {
        if (rates && rates[toCurrency] && amount) {
            const currentRate = rates[toCurrency];
            setRate(currentRate);
            const value = parseFloat(amount.toString()) * currentRate;
            setConvertedAmount(value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 }));
        } else {
            setRate(null);
            setConvertedAmount('');
        }
    }, [amount, toCurrency, rates]);

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (value === '' || /^[0-9]*\.?[0-9]*$/.test(value)) {
            setAmount(value);
        }
    };

    const swapCurrencies = () => {
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
    };

    return (
        <div className="max-w-4xl mx-auto p-6 md:p-8 bg-gray-900 bg-opacity-70 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-700">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-2">Real-Time Currency Converter</h2>
            <p className="text-center text-gray-400 mb-6">Enter your API key and convert amounts instantly.</p>

            <div className="mb-6">
                <label htmlFor="apiKey" className="block text-sm font-medium text-cyan-300 mb-2">Your ExchangeRate-API Key</label>
                <input
                    id="apiKey"
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Enter your free API key here"
                    className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                />
            </div>
            
            {error && (
                <div className="mb-4 p-3 bg-red-900 bg-opacity-50 border border-red-700 text-red-300 rounded-lg text-center">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                <div className="md:col-span-2">
                    <label htmlFor="amount" className="block text-sm font-medium text-cyan-300 mb-2">Amount</label>
                    <input
                        id="amount"
                        type="text"
                        value={amount}
                        onChange={handleAmountChange}
                        className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                    />
                </div>

                <div className="md:col-span-1 flex flex-col items-center">
                    <label className="block text-sm font-medium text-cyan-300 mb-2 invisible md:visible">Swap</label>
                    <button onClick={swapCurrencies} className="p-3 bg-gray-700 hover:bg-cyan-600 rounded-full text-white transition-colors duration-300 text-2xl w-12 h-12 flex items-center justify-center">
                        ⇄
                    </button>
                </div>
                
                <div className="md:col-span-2">
                    <label htmlFor="fromCurrency" className="block text-sm font-medium text-cyan-300 mb-2">From</label>
                    <select
                        id="fromCurrency"
                        value={fromCurrency}
                        onChange={(e) => setFromCurrency(e.target.value)}
                        className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                    >
                        {COMMON_CURRENCIES.map(curr => <option key={curr} value={curr}>{curr}</option>)}
                    </select>
                </div>
            </div>

            <div className="mt-6 text-center">
                 <label htmlFor="toCurrency" className="block text-sm font-medium text-cyan-300 mb-2">To</label>
                 <select
                    id="toCurrency"
                    value={toCurrency}
                    onChange={(e) => setToCurrency(e.target.value)}
                    className="w-full md:w-1/2 mx-auto p-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                >
                    {COMMON_CURRENCIES.map(curr => <option key={curr} value={curr}>{curr}</option>)}
                </select>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-700 text-center">
                {isLoading ? (
                    <div className="text-xl text-gray-400">Fetching live rates...</div>
                ) : (
                    <>
                        <p className="text-lg text-gray-300 mb-2">{amount} {fromCurrency} =</p>
                        <p className="text-4xl md:text-5xl font-bold text-cyan-400 break-all">{convertedAmount || 'N/A'} {toCurrency}</p>
                        {rate && (
                            <p className="mt-4 text-gray-400">
                                Current Rate: 1 {fromCurrency} = {rate.toFixed(6)} {toCurrency}
                            </p>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default CurrencyConverterTool;
