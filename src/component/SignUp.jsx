import { useEffect, useState } from 'react';
import Validate from './Validate';

const SignUp = ({ submitForm }) => {
	const [value, setValue] = useState({
		fullname: '',
		email: '',
		password: '',
	});

	const [errors, setErrors] = useState({});
	const [dataIsCorrect, setDataIsCorrect] =
		useState(false);

	const handleFormSubmit = (e) => {
		e.preventDefault();
		setErrors(Validate(value));
		setDataIsCorrect(true);
	};
	const handleChange = (e) => {
		setValue({
			...value,
			[e.target.name]: e.target.value,
		});
	};

	useEffect(() => {
		if (
			Object.keys(errors).length === 0 &&
			dataIsCorrect
		) {
			submitForm(true);
		}
	}, [errors]);

	return (
		<div className='container'>
			<div className='app-wrapper'>
				<div className='title'>
					<h2>Create Account</h2>
				</div>
				<form className='form-wrapper'>
					<div className='name'>
						<label className='label'>
							Full Name
						</label>
						<input
							type='text'
							className='input'
							name='fullname'
							value={value.fullname}
							onChange={handleChange}
						/>
						{errors.fullname && (
							<p className='error'>
								{errors.fullname}
							</p>
						)}
					</div>
					<div className='email'>
						<label className='label'>Email</label>
						<input
							type='text'
							className='input'
							name='email'
							value={value.email}
							onChange={handleChange}
						/>
						{errors.email && (
							<p className='error'>
								{errors.email}
							</p>
						)}
					</div>
					<div className='password'>
						<label className='label'>
							Password
						</label>
						<input
							type='password'
							className='input'
							name='password'
							value={value.password}
							onChange={handleChange}
						/>
						{errors.password && (
							<p className='error'>
								{errors.password}
							</p>
						)}
						<div>
							<button
								className='submit'
								onClick={handleFormSubmit}>
								Sign Up
							</button>
						</div>
					</div>
				</form>
			</div>
		</div>
	);
};

export default SignUp;
