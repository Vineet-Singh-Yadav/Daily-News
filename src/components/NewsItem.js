import React from 'react'

export default function NewsItem (props) {
    
        let { title, discription, imageUrl, newsUrl, author, date, source } = props;
        return (
            <div className='my-3'>
                <div className="card">
                    <div style={{display:'flex', justifyContent:'flex-end', position:'absolute', right:'0'}}>
                        <span className="badge rounded-pill bg-danger">{source}</span>
                    </div>

                    <img src={!imageUrl ? "https://image.cnbcfm.com/api/v1/image/108193084-17…ein_Callout_update.jpg?v=1756819687&w=1920&h=1080" : imageUrl} className="card-img-top" alt="img" />
                    <div className="card-body">
                        <h5 className="card-title">{title}...</h5>
                        <p className="card-text">{discription}...</p>
                        <p className="card-text"><small className="text-body-secondary">By {!author ? "Unkown" : author} on {date = new Date(date).toGMTString()}</small></p>
                        <a href={newsUrl} target="_blank" rel="noreferrer" className="btn btn-dark">Read More</a>
                    </div>
                </div>
            </div>
        )
    
}


// import React, { Component } from 'react'

// export default class NewsItem extends Component {
//     render() {
//         let { title, discription, imageUrl, newsUrl, author, date, source } = this.props;
//         return (
//             <div className='my-3'>
//                 <div className="card">
//                     <div>
//                         <span className="badge rounded-pill bg-danger">{source}
// </span>
//                     </div>

//                     <img src={!imageUrl ? "https://image.cnbcfm.com/api/v1/image/108193084-17…ein_Callout_update.jpg?v=1756819687&w=1920&h=1080" : imageUrl} className="card-img-top" alt="img" />
//                     <div className="card-body">
//                         <h5 className="card-title">{title}...</h5>
//                         <p className="card-text">{discription}...</p>
//                         <p class="card-text"><small class="text-body-secondary">By {!author ? "Unkown" : author} on {date = new Date(date).toGMTString()}</small></p>
//                         <a href={newsUrl} target="_blank" rel="noreferrer" className="btn btn-dark">Read More</a>
//                     </div>
//                 </div>
//             </div>
//         )
//     }
// }
