import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';

const CountriesSelect = ({
  onCountryChange,
}: {
  onCountryChange: (location: {
    countryCode: string;
    callingCode: string;
    countryName: string;
    stateName: string;
    cityName: string;
  } | ((prev: any) => any)) => void;
}) => {
  const [countryData, setCountryData] = useState([]);
  const [stateData, setStateData] = useState([]);
  const [cityData, setCityData] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedCountryName, setSelectedCountryName] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedStateName, setSelectedStateName] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCityName, setSelectedCityName] = useState('');
  const [isFocus, setIsFocus] = useState(false);

  const API_KEY = 'MW5GM0NDSFZqcVBJZ05zdUpqN1FqSWpjWkV1VzI0QWVIdnJ4bUhLNw==';

  useEffect(() => {
    axios
      .get('https://api.countrystatecity.in/v1/countries', {
        headers: { 'X-CSCAPI-KEY': API_KEY },
      })
      .then((response) => {
        const countryArray = response.data.map((country: any) => ({
          value: country.iso2,
          label: country.name,
          callingCode: country.phone,
        }));
        setCountryData(countryArray);
      })
      .catch((error) => console.log('Country fetch error:', error));
  }, []);

  const HandleState = (countryCode: string) => {
    axios
      .get(`https://api.countrystatecity.in/v1/countries/${countryCode}/states`, {
        headers: { 'X-CSCAPI-KEY': API_KEY },
      })
      .then((response) => {
        const stateArray = response.data.map((state: any) => ({
          value: state.iso2,
          label: state.name,
        }));
        setStateData(stateArray);
        setCityData([]);
        setSelectedState('');
        setSelectedStateName('');
        setSelectedCity('');
        setSelectedCityName('');
      })
      .catch((error) => console.log('State fetch error:', error));
  };

  const HandleCity = (countryCode: string, stateCode: string) => {
    axios
      .get(
        `https://api.countrystatecity.in/v1/countries/${countryCode}/states/${stateCode}/cities`,
        { headers: { 'X-CSCAPI-KEY': API_KEY } }
      )
      .then((response) => {
        const cityArray = response.data.map((city: any) => ({
          value: city.id,
          label: city.name,
        }));
        setCityData(cityArray);
        setSelectedCity('');
        setSelectedCityName('');
      })
      .catch((error) => console.log('City fetch error:', error));
  };

  return (
    <View style={styles.container}>
      {/* Country Dropdown */}
      <Dropdown
        style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={countryData}
        search
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? 'Select Country' : '...'}
        searchPlaceholder="Search..."
        value={selectedCountry}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item) => {
          setSelectedCountry(item.value);
          setSelectedCountryName(item.label);
          HandleState(item.value);
          onCountryChange({
            countryCode: item.value,
            callingCode: item.callingCode,
            countryName: item.label,
            stateName: '',
            cityName: '',
          });
          setIsFocus(false);
        }}
      />

      {/* State Dropdown */}
      <Dropdown
        style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={stateData}
        search
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? 'Select State' : '...'}
        searchPlaceholder="Search..."
        value={selectedState}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item) => {
          setSelectedState(item.value);
          setSelectedStateName(item.label);
          HandleCity(selectedCountry, item.value);
          onCountryChange((prev) => ({
            ...prev,
            stateName: item.label,
          }));
          setIsFocus(false);
        }}
      />

      {/* City Dropdown */}
      <Dropdown
        style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={cityData}
        search
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? 'Select City' : '...'}
        searchPlaceholder="Search..."
        value={selectedCity}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item) => {
          setSelectedCity(item.value);
          setSelectedCityName(item.label);
          onCountryChange((prev) => ({
            ...prev,
            cityName: item.label,
          }));
          setIsFocus(false);
        }}
      />
    </View>
  );
};

export default CountriesSelect;

const styles = StyleSheet.create({
  container: { backgroundColor: 'white', padding: 16 },
  dropdown: {
    height: 50,
    borderColor: 'gray',
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
    marginBottom: 10,
  },
  placeholderStyle: { fontSize: 16 },
  selectedTextStyle: { fontSize: 16 },
  iconStyle: { width: 20, height: 20 },
  inputSearchStyle: { height: 40, fontSize: 16 },
});
