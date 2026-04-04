


export default function OnChangeComp(){
    function hangleChange(event){
        console.log();
    }
    return(
        <div>
            <h2>Событие onChange</h2>

            <input type="text" 
            placeholder="Введите текст"
            onChange={{hangleChange}}/>
        </div>
    )
}