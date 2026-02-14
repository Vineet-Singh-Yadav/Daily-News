import React, {useState, useEffect} from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types';
import InfiniteScroll from "react-infinite-scroll-component";

export default function News (props) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalArticals, setTotalArticals] = useState(0);
  

 
  const capitalizeFirstLetter=(string)=>{
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  const updateNews= async()=>{
    props.setProgress(10);
    let url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
    setLoading(true);
    props.setProgress(30);
    let data= await fetch(url);
    let parsedData= await data.json()
    props.setProgress(70);
    console.log(parsedData);
    setArticles(parsedData.articles);
    setTotalArticals(parsedData.totalResults);
    setLoading(false);
    props.setProgress(100);
  }

  useEffect(() => {
    document.title=`${capitalizeFirstLetter(props.category)} - DailyNews`;
    updateNews();
    // eslint-disable-next-line
  }, []); 

  
const  fetchMoreData = async() => {
    
    let url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page+1}&pageSize=${props.pageSize}`;
    setPage(page + 1);
    let data= await fetch(url);
    let parsedData= await data.json()
    console.log(parsedData);
    setArticles(articles.concat(parsedData.articles));
    setTotalArticals(parsedData.totalResults);
  }

    return (
    <>
        <h2 className='text-center' style={{marginTop :"80px"}}>DailyNews- Top {props.category} headlines of today...</h2>
         {loading && <Spinner/>}

         <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length < totalArticals}
          loader={<Spinner/>}
        >
          <div className="container">
         <div className="row">
           {articles.map((element)=>{
             return <div className="col-md-4" key={element.url}>
               <NewsItem title={element.title?element.title.slice(0,45):""} discription={element.description?element.description.slice(0,88):""} imageUrl={element.urlToImage?element.urlToImage:""} author={element.author} date={element.publishedAt}  newsUrl={element.url}
               source={element.source.name}/>
             </div>
           }
           )}
         </div>
         </div>
          </InfiniteScroll>
     </>
    )
}

News.defaultProps={
    country: 'us',
    pageSize: 9,
    category: 'general',
  }
News.propTypes={
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
  }





