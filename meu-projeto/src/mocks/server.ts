import { createServer, Model } from 'miragejs'

createServer({
    models: {
        todos: Model
    },
    routes(){
        this.namespace='api';

        this.get('/todos', ()=>{
            return [{id:'1',label:'sla',complete:false}]
        });
    }
})