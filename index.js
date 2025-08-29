import express from 'express'

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        if (!Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                message: "Invalid input."
            });
        }

        const response = {
            is_success: true,
            user_id: "udanth_reddy_22042005",
            email: "udanth.22bec7262@vitapstudent.ac.in",
            roll_number: "22BEC7262",
            odd_numbers: [],
            even_numbers: [],
            alphabets: [],
            special_characters: [],
            sum: "0",
            concat_string: ""
        };

        let totalSum = 0;
        let alphabetString = "";

        for (const item of data) {
            const str = item.toString();
            const num = Number(str);

            if (!isNaN(num) && str.trim() !== "") {
                totalSum += num;
                if (num % 2 === 0) {
                    response.even_numbers.push(str);
                } else {
                    response.odd_numbers.push(str);
                }
            } else if (isAlphabetOnly(str)) {
                response.alphabets.push(str.toUpperCase());
                alphabetString += str;
            } else {
                response.special_characters.push(str);
            }
        }

        response.sum = totalSum.toString();

        const reversed = [...alphabetString].reverse();
        response.concat_string = reversed.map((ch, i) =>
            i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()
        ).join("");

        res.status(200).json(response);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            is_success: false,
            message: "Server error"
        });
    }
});

function isAlphabetOnly(str) {
    if (!str) return false;
    for (let ch of str) {
        const code = ch.charCodeAt(0);
        if (
            !(code >= 65 && code <= 90) &&
            !(code >= 97 && code <= 122)
        ) {
            return false;
        }
    }
    return true;
}

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});
