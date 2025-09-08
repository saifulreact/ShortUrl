const shorturl=(req,res)=>{
    const {url}=req.body;
    
    const validateUrl = (url) => {
    if (!url) return "wrong";

    // Regex explanation:
    // ^(https?:\/\/)        -> starts with http:// or https://
    // (www\.)?              -> optional www.
    // [a-zA-Z0-9.-]+        -> domain name
    // \.[a-zA-Z]{2,}        -> top-level domain like .com, .net
    // (\/[^\s]*)?$          -> optional path
    const regex = /^(https?:\/\/)(www\.)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/[^\s]*)?$/;

    return regex.test(url) ? "right" : "wrong";
};

module.exports = validateUrl;


    res.send(url)
}
module.exports=shorturl;