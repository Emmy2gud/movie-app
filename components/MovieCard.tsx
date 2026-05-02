import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { icons } from '@/assets/constants/icons'

const MovieCard = ({ id, title, poster_path, release_date, vote_average }: Movie) => {
    return (
        // <View>

        // </View>
        <Link href={`/movie/${id}`} asChild>
            <TouchableOpacity className='w-[30%]'>
                <Image source={{ uri: poster_path ? `https://image.tmdb.org/t/p/w500${poster_path}` : 'https://placehold.co/600x400/1a1a1a/ffffff.png' }} className="w-full h-48 rounded-lg" resizeMode='cover' />
                <Text className='text-white font-bold text-sm' numberOfLines={1}>
                    {title}
                </Text>
                <View className='flex-row items-center justify-content gap-x-1'>
                    <Image source={icons.star} className="size-4" />
                    <Text className='text-white font-bold text-xs uppercase'>
                        {Math.round(vote_average / 2)}
                    </Text>
                </View>
                <View className='flex-row items-center justify-between'>
                    <Text className='text-white font-medium text-xs uppercase'>
                        {release_date?.split('-')[0]}
                    </Text>
                    {/* <Text className='text-light-300 font-medium text-xs uppercase'>
                       Movie
                    </Text> */}
                </View>
            </TouchableOpacity>
        </Link>
    )
}

export default MovieCard

const styles = StyleSheet.create({})