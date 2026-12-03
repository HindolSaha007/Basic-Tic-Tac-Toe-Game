let boxes = document.querySelectorAll(".box");
let reset_btn = document.querySelector("#reset");
let new_game_btn = document.querySelector("#new-game");
let message = document.querySelector(".msg-container");
let msg = document.querySelector("#win-msg")

let playerO = true;

let winning_patterns = [
	[0,1,2],
	[0,3,6],
	[0,4,8],
	[1,4,7],
	[2,5,8],
	[2,4,6],
	[3,4,5],
	[6,7,8],
];

boxes.forEach((b) => {
	b.addEventListener("click", () => {
		if (playerO === true)
		{
			b.innerText = "O";
			playerO = false;
		}
		else
		{
			b.innerText = "X";
			playerO = true;
		}
		b.disabled = true;

		check_winner()
	})
})

const disable = () =>{
	for(let b of boxes)
	{
		b.disabled = true;
	}
}

const enable = () =>{
	for(let b of boxes)
	{
		b.disabled = false;
		b.innerText = "";
	}
}

const new_game = () =>{
	playerO = true;
	enable();
	message.classList.add("hide");
}

const showwinner = (winner) =>{
	msg.innerText = "Congratulations, Winner is "+ winner;
	message.classList.remove("hide");
	disable();
}

const check_winner = () => {
	for (let pattern of winning_patterns)
	{
		let pos1val = boxes[pattern[0]].innerText;
		let pos2val = boxes[pattern[1]].innerText;
		let pos3val = boxes[pattern[2]].innerText;

		if (pos1val != "" && pos2val != "" && pos3val != "")
		{
			if (pos1val === pos2val && pos2val === pos3val)
			{
				console.log("Winner is ", pos1val);
				showwinner(pos1val);			
			}
		}
	}
};

new_game_btn.addEventListener("click", new_game);
reset_btn.addEventListener("click", new_game);

