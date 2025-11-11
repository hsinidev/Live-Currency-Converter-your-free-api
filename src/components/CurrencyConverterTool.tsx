import React, { useState, useEffect, useCallback } from 'react';

const COMMON_CURRENCIES = ["USD", "EUR", "JPY", "GBP", "AUD", "CAD", "CHF", "CNY", "HKD", "NZD", "SEK", "KRW", "SGD", "NOK", "MXN", "INR", "RUB", "ZAR", "TRY", "BRL"];

const CurrencyConverterTool: React.FC = () => {
    const [amount, setAmount] = useState<number | string>(1);
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('EUR');
    const [rates, setRates] = useState<{ [key: string]: number } | null>(null);
    const [convertedAmount, setConvertedAmount] = useState<string>('');
    const [rate, setRate] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchRates = useCallback(async () => {
        if (!fromCurrency) return;

        setIsLoading(true);
        setError(null);
        setRates(null); // Clear previous rates on new fetch

        try {
            const response = await fetch(`https://api.frankfurter.app/latest?from=${fromCurrency}`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to fetch exchange rates.');
            }
            const data = await response.json();
            
            // Add the base currency to the rates object for self-conversion (e.g., USD to USD)
            const allRates = { ...data.rates, [fromCurrency]: 1 };
            setRates(allRates);

        } catch (e: any) {
            setError('Could not fetch live rates. Please check your connection and try again.');
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    }, [fromCurrency]);

    useEffect(() => {
        fetchRates();
    }, [fetchRates]);

    useEffect(() => {
        if (rates && rates[toCurrency] && (amount || amount === 0)) {
            const currentRate = rates[toCurrency];
            setRate(currentRate);
            const value = parseFloat(amount.toString() || '0') * currentRate;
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
        <div className="max-w-2xl mx-auto p-6 md:p-8 bg-gray-900 bg-opacity-70 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-700">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-2">Real-Time Currency Converter</h2>
            <p className="text-center text-gray-400 mb-8">Select your currencies and convert amounts instantly.</p>
            
            {error && (
                <div className="my-4 p-3 bg-red-900 bg-opacity-50 border border-red-700 text-red-300 rounded-lg text-center">
                    {error}
                </div>
            )}

            <div className="space-y-6">
                <div>
                    <label htmlFor="amount" className="block text-sm font-medium text-cyan-300 mb-2">Amount</label>
                    <input
                        id="amount"
                        type="text"
                        value={amount}
                        onChange={handleAmountChange}
                        className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white text-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                        aria-label="Amount to convert"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
                    <div>
                        <label htmlFor="fromCurrency" className="block text-sm font-medium text-cyan-300 mb-2">From</label>
                        <select
                            id="fromCurrency"
                            value={fromCurrency}
                            onChange={(e) => setFromCurrency(e.target.value)}
                            className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                            aria-label="Source currency"
                        >
                            {COMMON_CURRENCIES.map(curr => <option key={curr} value={curr}>{curr}</option>)}
                        </select>
                    </div>

                    <div className="mt-7 text-center">
                        <button onClick={swapCurrencies} className="p-3 bg-gray-700 hover:bg-cyan-600 rounded-full text-white transition-colors duration-300 text-2xl w-12 h-12 flex items-center justify-center" aria-label="Swap currencies">
                            ⇄
                        </button>
                    </div>
                    
                    <div>
                        <label htmlFor="toCurrency" className="block text-sm font-medium text-cyan-300 mb-2">To</label>
                         <select
                            id="toCurrency"
                            value={toCurrency}
                            onChange={(e) => setToCurrency(e.target.value)}
                            className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                            aria-label="Target currency"
                        >
                            {COMMON_CURRENCIES.map(curr => <option key={curr} value={curr}>{curr}</option>)}
                        </select>
                    </div>
                </div>
            </div>


            <div className="mt-8 pt-6 border-t border-gray-700 text-center min-h-[140px] flex flex-col justify-center">
                {isLoading ? (
                    <div className="flex justify-center items-center h-full">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
                        <span className="ml-3 text-xl text-gray-400">Fetching live rates...</span>
                    </div>
                ) : !error && convertedAmount ? (
                    <>
                        <p className="text-lg text-gray-300 mb-2">{amount || 0} {fromCurrency} =</p>
                        <p className="text-4xl md:text-5xl font-bold text-cyan-400 break-all">{convertedAmount} {toCurrency}</p>
                        {rate && (
                            <p className="mt-4 text-gray-400">
                                Current Rate: 1 {fromCurrency} = {rate.toFixed(6)} {toCurrency}
                            </p>
                        )}
                    </>
                ) : !error ? (
                     <p className="text-xl text-gray-500">Enter an amount to see the conversion.</p>
                ) : null}
            </div>
        </div>
    );
};

export default CurrencyConverterTool;