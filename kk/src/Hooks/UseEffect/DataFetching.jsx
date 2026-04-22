import react, {useState, useEffect} from 'react' ;

const DataFetching = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://jsonplaceholder.typecode.com/posts/1')
        .then((response) => response.json())
        .then((json) => {
            setData(json);
            setLoading(false);
        });
    }, []);

    return
}

