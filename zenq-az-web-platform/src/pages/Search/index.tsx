import React, {useState} from 'react'

import SearchBar from '../../components/search-bar';
import GoBackHeader from '../../components/goback-header';
import BottomNav from '../../components/bottom-navigation';
const SearchPage:React.FC = () => {
  const [_searchResult, setSearchResult] = useState<string>('');
  
  return (
    <>
        <GoBackHeader pageHeader='Search' displayBtn={false} btnTxt=''/>
        <SearchBar searchResultValue={setSearchResult}/>
        <BottomNav/>
    </>
  )
}

export default SearchPage;