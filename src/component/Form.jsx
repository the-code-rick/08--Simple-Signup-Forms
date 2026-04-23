import SignUp from './SignUp';
import SignupFormSuccess from './SignupFormSuccess';
import { useState } from 'react';

const Form = () => {
	const [formIsSubmitted, setFormIsSubmitted] =
		useState(false);

	const submitForm = () => {
		setFormIsSubmitted(true);
	};
	return (
		<div>
			{!formIsSubmitted ? (
				<SignUp submitForm={submitForm} />
			) : (
				<SignupFormSuccess />
			)}
		</div>
	);
};

export default Form;
